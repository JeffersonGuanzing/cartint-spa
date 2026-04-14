import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb } from '../../../shared/components/index';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.scss'
})
export class CustomersListComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Customers' }
  ];

  columns: ColumnDef[] = [
    { field: 'full_name', header: 'Name', sortable: true },
    { field: 'email', header: 'Email', sortable: true },
    { field: 'phone', header: 'Phone' },
    { field: 'city', header: 'City', sortable: true },
    { field: 'vehicles_count', header: 'Vehicles' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-user-edit', severity: 'info' },
    { label: 'History', icon: 'pi pi-history', severity: 'secondary' }
  ];

  customers = [
    { guid: '1', full_name: 'John Doe', email: 'john@example.com', phone: '09171234567', city: 'Quezon City', vehicles_count: 2 },
    { guid: '2', full_name: 'Jane Smith', email: 'jane@example.com', phone: '09187654321', city: 'Makati', vehicles_count: 1 },
    { guid: '3', full_name: 'Mike Wilson', email: 'mike@example.com', phone: '09192223333', city: 'Taguig', vehicles_count: 3 }
  ];
}
