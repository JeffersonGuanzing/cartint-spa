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
import { VehicleApi } from '../../admin/vehicles/vehicle.api';
import { CustomerApi } from '../../admin/customers/customer.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
@Component({
  selector: 'app-saved-vehicles',
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './saved-vehicles.component.html',
  styleUrl: './saved-vehicles.component.scss',
})
export class SavedVehiclesComponent implements OnInit {
  constructor(
    private _vehicleApi: VehicleApi,
    private _customerApi: CustomerApi,
    private _crudModal: CrudModalService,
    private _authService: KeycloakAuthService,
  ) {}

  ngOnInit(): void {
    this.userId = this._authService.getUserId();
    this.getVehicles();
    this.getVehicleTypes();
    this.getCustomers();
  }

  vehicles: any[] = [];
  vehicleTypes: any[] = [];
  customers: any[] = [];
  userId: string = '';
  skip = 0;
  take = 50;
  

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Vehicles' },
  ];

  columns: ColumnDef[] = [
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
        type: 'text' as const,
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
        const payload = { ...data, guid: uuidv4(), customer_id: this.userId };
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
          const payload = { ...formData, guid: data.guid, customer_id: this.userId };
          return this._vehicleApi.updateVehicle(payload);
        },
        onSuccess: () => this.getVehicles(),
      });
    }
  }

  getVehicles(): void {
    this._vehicleApi
      .getPaginatedVehicle(
        this.skip,
        this.take,
        { customer_id: { eq: this.userId } },
        [{ created_at: SortEnumType.Desc }],
      )
      .subscribe((res: any) => {
        this.vehicles = (res.data?.vehiclePaginated?.items || []).map(
          (e: any) => ({
            ...e,
            type_name: e.vehicle_type?.type_name ?? 'N/A',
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
