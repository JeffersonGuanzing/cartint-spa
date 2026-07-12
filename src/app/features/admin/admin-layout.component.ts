import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarNavComponent } from '../../shared/components/sidebar-nav/sidebar-nav.component';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarNavComponent, ButtonModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {
  sidebarCollapsed = false;
  mobileSidebarVisible = false;

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi pi-home', routerLink: '/admin' },
    {
      label: 'Operations',
      icon: 'pi pi-briefcase',
      items: [
        { label: 'Bookings', icon: 'pi pi-calendar', routerLink: '/admin/bookings' },
        { label: 'Schedules', icon: 'pi pi-clock', routerLink: '/admin/schedules' }
      ]
    },
    {
      label: 'Inventory',
      icon: 'pi pi-box',
      items: [
        { label: 'Items', icon: 'pi pi-box', routerLink: '/admin/inventory' },
        { label: 'Usage', icon: 'pi pi-chart-line', routerLink: '/admin/inventory-usage' }
      ]
    },
    {
      label: 'Management',
      icon: 'pi pi-users',
      items: [
        { label: 'Customers', icon: 'pi pi-users', routerLink: '/admin/customers' },
        { label: 'Vehicles', icon: 'pi pi-car', routerLink: '/admin/vehicles' },
        { label: 'Staff', icon: 'pi pi-id-card', routerLink: '/admin/staff' }
      ]
    },
    {
      label: 'Configurations',
      icon: 'pi pi-cog',
      items: [
        { label: 'Services', icon: 'pi pi-cog', routerLink: '/admin/services' },
        { label: 'Reviews', icon: 'pi pi-star', routerLink: '/admin/reviews' }
      ]
    }
  ];

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  showMobileSidebar() {
    this.mobileSidebarVisible = true;
  }
}
