import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb } from '../../../shared/components/index';

@Component({
  selector: 'app-vehicles-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './vehicles-list.component.html',
  styleUrl: './vehicles-list.component.scss'
})
export class VehiclesListComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Vehicles' }
  ];

  columns: ColumnDef[] = [
    { field: 'make', header: 'Make', sortable: true },
    { field: 'model', header: 'Model', sortable: true },
    { field: 'year', header: 'Year', sortable: true },
    { field: 'license_plate', header: 'License Plate' },
    { field: 'owner_name', header: 'Owner' },
    { field: 'type', header: 'Type' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'View Owner', icon: 'pi pi-user', severity: 'secondary' }
  ];

  vehicles = [
    { guid: '1', make: 'Toyota', model: 'Vios', year: 2022, license_plate: 'ABC 1234', owner_name: 'John Doe', type: 'Sedan' },
    { guid: '2', make: 'Honda', model: 'CR-V', year: 2023, license_plate: 'XYZ 9876', owner_name: 'Jane Smith', type: 'SUV' },
    { guid: '3', make: 'Ford', model: 'Ranger', year: 2021, license_plate: 'PQR 5555', owner_name: 'Mike Wilson', type: 'Truck' }
  ];
}
