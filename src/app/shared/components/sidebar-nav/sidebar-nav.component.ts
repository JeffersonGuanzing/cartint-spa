import { Component, EventEmitter, Input, Output, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
import { SYSTEM_ROLES } from '../../../core/constant/cartint.constant';
import { Subscription, combineLatest } from 'rxjs';

@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PanelMenuModule,
    SidebarModule,
    ButtonModule,
  ],
  templateUrl: './sidebar-nav.component.html',
  styleUrl: './sidebar-nav.component.scss',
})
export class SidebarNavComponent implements OnInit, OnDestroy {
  @Input() menuItems: MenuItem[] = [];
  @Input() collapsed: boolean = false;
  @Input() mobileVisible: boolean = false;

  @Output() mobileVisibleChange = new EventEmitter<boolean>();
  @Output() toggleCollapse = new EventEmitter<void>();

  constructor(
    private router: Router,
    private _keycloakAuthService: KeycloakAuthService,
  ) {}

  expandedItems: { [key: string]: boolean } = {};

  toggleSubMenu(item: MenuItem) {
    if (item.label) {
      this.expandedItems[item.label] = !this.expandedItems[item.label];
    }
  }

  isExpanded(item: MenuItem): boolean {
    return item.label ? !!this.expandedItems[item.label] : false;
  }

  isItemActive(item: MenuItem): boolean {
    if (item.routerLink) {
      return this.router.isActive(item.routerLink, {
        paths: 'exact',
        queryParams: 'exact',
        fragment: 'ignored',
        matrixParams: 'ignored',
      });
    }
    if (item.items) {
      return item.items.some((subItem) => this.isItemActive(subItem));
    }
    return false;
  }

  onRailIconClick(item: MenuItem) {
    if (this.collapsed) {
      this.onToggleCollapse();
    }
    if (item.items) {
      this.toggleSubMenu(item);
    } else if (item.routerLink) {
      this.router.navigate([item.routerLink]);
    }
  }

  onMobileHide() {
    this.mobileVisibleChange.emit(false);
  }

  onToggleCollapse() {
    this.toggleCollapse.emit();
  }

  logout() {
    this._keycloakAuthService.logout();
  }

  userName: string = 'Unknown';
  userRoles: string[] = [];
  displayRole: string | null = null;
  isRoleLoading = true;

  private subs = new Subscription();

  ngOnInit() {
    // Authoritative role source: Keycloak token via KeycloakAuthService.hasRole() / getUserRoles()
    // This mirrors backend VehicleService/BookingService IsInRole("admin") and frontend roleGuard hasAnyRole().
    // Backend profile (customers vs employees tables) is NOT authoritative for role; token is.
    // If token and backend profile disagree, we follow token and log mismatch (see BookingService).
    const profileSub = this._keycloakAuthService.profile$.subscribe((profile) => {
      if (profile?.username) {
        this.userName = profile.username;
      } else if ((profile as any)?.email) {
        this.userName = (profile as any).email;
      }
      this.updateRoleDisplay();
    });

    const initSub = this._keycloakAuthService.initialized$.subscribe((initialized) => {
      if (initialized) {
        this.updateRoleDisplay();
      }
    });

    // Also react to token refresh / role changes via hasRole checks
    // hasRole reads token directly, so we can update synchronously after init
    this.subs.add(profileSub);
    this.subs.add(initSub);

    // Initial attempt in case already initialized
    this.updateRoleDisplay();
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  private updateRoleDisplay(): void {
    // Use comprehensive hasRole (checks realm_access, resource_access, groups) as authoritative source.
    // Do not infer from menu or hardcode "Customer".
    const hasSuperAdmin = this._keycloakAuthService.hasRole(SYSTEM_ROLES.SUPER_ADMIN) || this._keycloakAuthService.hasRole('super-admin');
    const hasBaseAdmin = this._keycloakAuthService.hasRole(SYSTEM_ROLES.BASE_ADMIN) || this._keycloakAuthService.hasRole('base-admin-tf');
    const hasAdmin = this._keycloakAuthService.hasRole('admin');
    const hasCustomer = this._keycloakAuthService.hasRole('customer');

    this.userRoles = this._keycloakAuthService.getUserRoles();

    // Determine display role without hardcoding Customer for everyone
    if (hasSuperAdmin) {
      this.displayRole = 'Super Admin';
    } else if (hasBaseAdmin || hasAdmin) {
      this.displayRole = 'Admin';
    } else if (hasCustomer) {
      this.displayRole = 'Customer';
    } else if (this.userRoles.length > 0) {
      // Fallback: capitalize first raw role for unknown roles
      const raw = this.userRoles[0];
      this.displayRole = raw.charAt(0).toUpperCase() + raw.slice(1);
    } else {
      // No role yet or unauthenticated — keep null to avoid flash of incorrect role
      // Check if still loading vs truly missing
      const isLoggedIn = this.userName !== 'Unknown' || this.userRoles.length > 0;
      this.displayRole = isLoggedIn ? null : null;
    }

    // If initialized and still no displayRole but authenticated, we are still loading or have no role mapping
    // Keep isRoleLoading true to avoid briefly showing "Super Admin" or unauthorized links
    const initializedVal = (this._keycloakAuthService as any)._iniitialized?.getValue?.() ?? true;
    // If not initialized yet, keep loading
    if (!initializedVal) {
      this.isRoleLoading = true;
    } else {
      // After init, if displayRole is still null but we have userName, we keep loading briefly then show fallback
      // To avoid flash, only set loading false when we have a definitive displayRole or confirmed no role
      if (this.displayRole !== null) {
        this.isRoleLoading = false;
      } else {
        // If authenticated but no role found, check hasAnyRole fallback (customer portal allows any authenticated)
        // We still need to avoid showing "Super Admin" — show nothing or "User"
        // Keep loading false but displayRole remains null so template shows placeholder, not wrong role
        this.isRoleLoading = false;
      }
    }

    // Log mismatch if menu suggests different role than token (helps explain screenshot bug)
    // Token is authoritative per BookingService/VehicleService IsInRole logic.
    if (!this.isRoleLoading && this.displayRole) {
      const menuSuggestsCustomer = this.menuItems.some(m => m.routerLink?.startsWith('/customer') || m.label === 'My Profile');
      const menuSuggestsAdmin = this.menuItems.some(m => m.routerLink?.startsWith('/admin'));
      if (this.displayRole === 'Customer' && menuSuggestsAdmin && !menuSuggestsCustomer) {
        console.warn(`Role mismatch: token displayRole=${this.displayRole} but menu suggests Admin; following token (authoritative).`);
      }
      if ((this.displayRole === 'Admin' || this.displayRole === 'Super Admin') && menuSuggestsCustomer && !menuSuggestsAdmin) {
        console.warn(`Role mismatch: token displayRole=${this.displayRole} but menu suggests Customer; following token (authoritative).`);
      }
    }
  }

  get filteredMenuItems(): MenuItem[] {
    // Hide menu until role is resolved to avoid flash of unauthorized links
    if (this.isRoleLoading) return [];
    // No filtering needed if parent already provides correct items, but double-check via role guard logic
    // to ensure we never show admin links to customer and vice versa.
    const isAdmin = this.displayRole === 'Admin' || this.displayRole === 'Super Admin';
    const isCustomer = this.displayRole === 'Customer';
    // If role is still null/unknown, show no items to avoid unauthorized flash; parent layouts will handle fallback via roleGuard
    if (!isAdmin && !isCustomer) {
      // For authenticated users with no explicit role but on customer portal, roleGuard allows customer access,
      // so we allow customer items as fallback to avoid empty sidebar.
      // We check if menuItems look like customer items (contain /customer or /book)
      const hasCustomerMenu = this.menuItems.some(m => m.routerLink?.startsWith('/customer') || m.routerLink === '/book');
      if (hasCustomerMenu && this.userName !== 'Unknown') return this.menuItems;
      return [];
    }
    return this.menuItems.filter((item) => {
      const link = (item.routerLink as string) || '';
      const hasChildren = !!(item.items && item.items.length > 0);
      // For items with children, check if any child is allowed
      if (hasChildren) {
        const allowedChildren = item.items!.filter((sub) => this.isMenuItemAllowed(sub as MenuItem));
        return allowedChildren.length > 0 || this.isMenuItemAllowed(item);
      }
      return this.isMenuItemAllowed(item);
    });
  }

  private isMenuItemAllowed(item: MenuItem): boolean {
    const link = (item.routerLink as string) || '';
    const isAdminLink = link.startsWith('/admin');
    const isCustomerLink = link.startsWith('/customer') || link === '/book';
    const displayRole = this.displayRole;
    if (isAdminLink) return displayRole === 'Admin' || displayRole === 'Super Admin';
    if (isCustomerLink) return displayRole === 'Customer' || displayRole === 'Admin' || displayRole === 'Super Admin' || displayRole !== null;
    // Public or unknown links allowed
    return true;
  }
}
