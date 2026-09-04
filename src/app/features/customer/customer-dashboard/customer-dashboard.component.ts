import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ColumnDef, Breadcrumb } from '../../../shared/components/index';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-customer-dashboard',
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    CardModule,
  ],
  templateUrl: './customer-dashboard.component.html',
  styleUrl: './customer-dashboard.component.scss',
})
export class CustomerDashboardComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Customer', route: '/customer' },
    { label: 'Dashboard' },
  ];

  recentBookings = [
    {
      guid: '1',
      customer: { first_name: 'John', last_name: 'Doe' },
      service_date: '2026-04-10',
      status: 'Pending',
      total_amount: 2500,
    },
    {
      guid: '2',
      customer: { first_name: 'Jane', last_name: 'Smith' },
      service_date: '2026-04-09',
      status: 'Confirmed',
      total_amount: 4500,
    },
    {
      guid: '3',
      customer: { first_name: 'Bob', last_name: 'Wilson' },
      service_date: '2026-04-08',
      status: 'Completed',
      total_amount: 6000,
    },
  ];

  columns: ColumnDef[] = [
    { field: 'customer.first_name', header: 'Customer' },
    { field: 'service_date', header: 'Date', type: 'date' },
    { field: 'total_amount', header: 'Amount', type: 'currency' },
    { field: 'status', header: 'Status', type: 'badge' },
  ];
}
