import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import {
  ColumnDef,
  ActionDef,
  Breadcrumb,
  RowActionEvent,
} from '../../../shared/components/index';
import { v4 as uuidv4 } from 'uuid';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { VehicleApi } from './vehicle.api';
import { CustomerApi } from '../customers/customer.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';

@Component({
  selector: 'app-vehicles-list',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './vehicles-list.component.html',
  styleUrl: './vehicles-list.component.scss',
})
export class VehiclesListComponent implements OnInit {
  vehicles: any[] = [];
  vehicleTypes: any[] = [];
  customers: any[] = [];

  skip = 0;
  take = 50;

  constructor(
    private _vehicleApi: VehicleApi,
    private _customerApi: CustomerApi,
    private _crudModal: CrudModalService,
  ) {}

  ngOnInit(): void {
    this.getVehicles();
    this.getVehicleTypes();
    this.getCustomers();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Vehicles' },
  ];

  columns: ColumnDef[] = [
    { field: 'customer_name', header: 'Customer', sortable: true },
    { field: 'make', header: 'Make', sortable: true },
    { field: 'model', header: 'Model', sortable: true },
    { field: 'year', header: 'Year', sortable: true },
    { field: 'color', header: 'Color' },
    { field: 'license_plate', header: 'License Plate' },
    { field: 'type_name', header: 'Type' },
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
  ];

  private getVehicleFields(): any[] {
    return [
      {
        key: 'customer_id',
        label: 'Customer',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.customers.map((c) => ({
          label: `${c.first_name} ${c.last_name}`,
          value: c.guid,
        })),
        colClass: 'col-12',
      },
      {
        key: 'make',
        label: 'Make',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'model',
        label: 'Model',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'year',
        label: 'Year',
        type: 'number' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'license_plate',
        label: 'License Plate',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'vehicle_type_id',
        label: 'Vehicle Type',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.vehicleTypes.map((t) => ({
          label: t.type_name,
          value: t.guid,
        })),
        colClass: 'col-12 md:col-6',
      },
    ];
  }

  onAdd(): void {
    this._crudModal.open({
      mode: 'create',
      title: 'Add Vehicle',
      fields: this.getVehicleFields(),
      submitFn: (data) => {
        const payload = { ...data, guid: uuidv4() };
        return this._vehicleApi.addVehicle(payload);
      },
      onSuccess: () => this.getVehicles(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Vehicle Details',
        fields: this.getVehicleFields(),
        loader: () =>
          this._vehicleApi
            .getVehicleSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.vehicleSingle)),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Vehicle',
        fields: this.getVehicleFields(),
        loader: () =>
          this._vehicleApi
            .getVehicleSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.vehicleSingle)),
        submitFn: (formData) => {
          const payload = { ...formData, guid: data.guid };
          return this._vehicleApi.updateVehicle(payload);
        },
        onSuccess: () => this.getVehicles(),
      });
    }
  }

  getVehicles(): void {
    this._vehicleApi
      .getPaginatedVehicle(this.skip, this.take, undefined, [
        { created_at: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        this.vehicles = (res.data?.vehiclePaginated?.items || []).map(
          (e: any) => ({
            ...e,
            type_name: e.vehicle_type?.type_name ?? 'N/A',
            customer_name: e.customer
              ? `${e.customer.first_name} ${e.customer.last_name}`
              : 'Unknown Customer',
          }),
        );
      });
  }

  getVehicleTypes(): void {
    this._vehicleApi.getAllVehicleType().subscribe((res) => {
      this.vehicleTypes = res;
    });
  }

  getCustomers(): void {
    this._customerApi.getAllCustomers().subscribe((res) => {
      this.customers = res;
    });
  }
}
