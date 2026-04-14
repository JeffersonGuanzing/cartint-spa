import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb } from '../../../shared/components/index';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './services-list.component.html',
  styleUrl: './services-list.component.scss'
})
export class ServicesListComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Services' }
  ];

  columns: ColumnDef[] = [
    { field: 'name', header: 'Service Name', sortable: true },
    { field: 'category', header: 'Category', sortable: true },
    { field: 'base_price', header: 'Base Price', type: 'currency', sortable: true },
    { field: 'estimated_duration', header: 'Duration (min)' },
    { field: 'is_active', header: 'Status', type: 'boolean' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'Toggle', icon: 'pi pi-power-off', severity: 'warn' }
  ];

  services = [
    { guid: '1', name: 'Carbon Tint', category: 'Standard', base_price: 2500, estimated_duration: 120, is_active: true },
    { guid: '2', name: 'Ceramic Pro', category: 'Premium', base_price: 4500, estimated_duration: 180, is_active: true },
    { guid: '3', name: 'Security Film', category: 'Advanced', base_price: 6000, estimated_duration: 240, is_active: true }
  ];
}
