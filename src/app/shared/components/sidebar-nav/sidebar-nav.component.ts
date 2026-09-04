import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';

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
export class SidebarNavComponent implements OnInit {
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

  ngOnInit() {
    this._keycloakAuthService.profile$.subscribe((profile) => {
      console.log('Profile: ', profile?.attributes);
      if (profile?.username) {
        this.userName = profile.username;
      }

      this.userRoles = this._keycloakAuthService.getUserRoles();
      console.log(`User Roles: `, this.userRoles);
    });
  }
}
