import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb } from '../../../shared/components/index';

@Component({
  selector: 'app-staff-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './staff-list.component.html',
  styleUrl: './staff-list.component.scss'
})
export class StaffListComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Staff' }
  ];

  columns: ColumnDef[] = [
    { field: 'full_name', header: 'Name', sortable: true },
    { field: 'email', header: 'Email' },
    { field: 'role', header: 'Role', sortable: true },
    { field: 'hire_date', header: 'Hire Date', type: 'date' },
    { field: 'is_active', header: 'Active', type: 'boolean' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-user-edit', severity: 'info' },
    { label: 'Schedule', icon: 'pi pi-calendar', severity: 'success' }
  ];

  staff = [
    { guid: '1', full_name: 'Tech One', email: 'tech1@example.com', role: 'Senior Installer', hire_date: '2022-01-15', is_active: true },
    { guid: '2', full_name: 'Tech Two', email: 'tech2@example.com', role: 'Junior Installer', hire_date: '2023-05-10', is_active: true },
    { guid: '3', full_name: 'Admin Staff', email: 'admin@example.com', role: 'Manager', hire_date: '2021-11-20', is_active: true }
  ];
}
