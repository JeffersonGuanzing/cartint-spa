import { Routes } from '@angular/router';
import { LandingComponent } from './features/landing/landing.component';
import { AdminLayoutComponent } from './features/admin/admin-layout.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { BookingsListComponent } from './features/admin/bookings/bookings-list.component';
import { CustomersListComponent } from './features/admin/customers/customers-list.component';
import { VehiclesListComponent } from './features/admin/vehicles/vehicles-list.component';
import { ServicesListComponent } from './features/admin/services/services-list.component';
import { StaffListComponent } from './features/admin/staff/staff-list.component';
import { roleGuard } from './core/auth/auth.guard';
import { publicGuard } from './core/auth/public.guard';
import { InventoryComponent } from './features/admin/inventory/inventory.component';
import { InventoryUsageComponent } from './features/admin/inventory-usage/inventory-usage.component';
import { CustomerLayoutComponent } from './features/customer/customer-layout.component';
import { CustomerDashboardComponent } from './features/customer/customer-dashboard/customer-dashboard.component';
import { ScheduleListComponent } from './features/admin/schedules/schedule-list.component';
import { ReviewsListComponent } from './features/admin/reviews/reviews-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'public', pathMatch: 'full' },
  {
    path: 'public',
    canActivate: [publicGuard],
    component: LandingComponent,
  },
  {
    path: 'register',
    canActivate: [publicGuard],
    loadComponent: () =>
      import('./features/auth/customer-register/customer-register.component').then(
        (m) => m.CustomerRegisterComponent,
      ),
  },
  {
    path: 'book',
    canActivate: [publicGuard],
    loadComponent: () =>
      import('./features/booking/customer-booking.component').then(
        (m) => m.CustomerBookingComponent,
      ),
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [roleGuard],
    data: { roles: ['admin'] },
    children: [
      { path: '', component: DashboardComponent },
      { path: 'bookings', component: BookingsListComponent },
      { path: 'customers', component: CustomersListComponent },
      { path: 'vehicles', component: VehiclesListComponent },
      { path: 'services', component: ServicesListComponent },
      { path: 'staff', component: StaffListComponent },
      { path: 'inventory', component: InventoryComponent },
      { path: 'inventory-usage', component: InventoryUsageComponent },
      { path: 'schedules', component: ScheduleListComponent },
      { path: 'reviews', component: ReviewsListComponent },
    ],
  },
  {
    path: 'customer',
    component: CustomerLayoutComponent,
    canActivate: [roleGuard],
    data: { roles: ['customer'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      // { path: 'dashboard', component: CustomerDashboardComponent },
      {
        path: 'account-management',
        loadComponent: () =>
          import('./features/customer/account-management/account-management.component').then(
            (m) => m.AccountManagementComponent,
          ),
      },
      {
        path: 'booking-history',
        loadComponent: () =>
          import('./features/customer/booking-history/booking-history.component').then(
            (m) => m.BookingHistoryComponent,
          ),
      },
      {
        path: 'saved-vehicles',
        loadComponent: () =>
          import('./features/customer/saved-vehicles/saved-vehicles.component').then(
            (m) => m.SavedVehiclesComponent,
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'public' },
];
