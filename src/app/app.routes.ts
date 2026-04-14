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

export const routes: Routes = [
  {
    path: 'public',
    canActivate: [publicGuard],
    component: LandingComponent
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'bookings', component: BookingsListComponent },
      { path: 'customers', component: CustomersListComponent },
      { path: 'vehicles', component: VehiclesListComponent },
      { path: 'services', component: ServicesListComponent },
      { path: 'staff', component: StaffListComponent },
    ]
  },
  { path: '**', redirectTo: '' }
];
