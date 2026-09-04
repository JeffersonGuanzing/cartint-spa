import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarNavComponent } from '../../shared/components/sidebar-nav/sidebar-nav.component';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-customer-layout',
  imports: [SidebarNavComponent, RouterModule, CommonModule, ButtonModule],
  templateUrl: './customer-layout.component.html',
  styleUrl: './customer-layout.component.scss',
})
export class CustomerLayoutComponent {
  sidebarCollapsed = false;
  mobileSidebarVisible = false;

  menuItems: MenuItem[] = [
    // { label: 'Dashboard', icon: 'pi pi-home', routerLink: '/customer/dashboard' },
    {
      label: 'My Profile',
      icon: 'pi pi-user',
      routerLink: '/customer/dashboard',
    },
    {
      label: 'Book Now',
      icon: 'pi pi-calendar-plus',
      routerLink: '/book',
      styleClass: 'sidebar-cta-item',
    },
    {
      label: 'Booking History',
      icon: 'pi pi-history',
      routerLink: '/customer/booking-history',
    },
    {
      label: 'Saved Vehicles',
      icon: 'pi pi-heart',
      routerLink: '/customer/saved-vehicles',
    },
  ];

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  showMobileSidebar() {
    this.mobileSidebarVisible = true;
  }
}
