import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb, RowActionEvent } from '../../../shared/components/index';
import { ServicesApi } from './services.api';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { Service_Categories, Service_Type, Services, SortEnumType } from '../../../graphql/graphql';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './services-list.component.html',
  styleUrl: './services-list.component.scss'
})
export class ServicesListComponent implements OnInit {

  services: Services[] = [];
  serviceCategories: Service_Categories[] = [];
  serviceTypes: Service_Type[] = [];

  skip = 0;
  take = 50;

  constructor(
    private _servicesApi: ServicesApi,
    private _crudModal: CrudModalService,
  ) { }

  ngOnInit(): void {
    this.getServices();
    this.getServiceCategories();
    this.getServiceTypes();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Services' }
  ];

  columns: ColumnDef[] = [
    { field: 'name', header: 'Service Name', sortable: true },
    { field: 'category.name', header: 'Category', sortable: true },
    { field: 'base_price', header: 'Base Price', type: 'currency', sortable: true },
    { field: 'estimated_duration', header: 'Duration (min)' },
  ];

  actions: ActionDef[] = [
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'Toggle', icon: 'pi pi-power-off', severity: 'warn' }
  ];

  // Field definitions shared across create / update / view
  private getServiceFields(): any[] {
    return [
      {
        key: 'name',
        label: 'Service Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'textarea' as const,
        colClass: 'col-12',
      },
      {
        key: 'base_price',
        label: 'Base Price',
        type: 'currency' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
        currencyCode: 'PHP'
      },
      {
        key: 'estimated_duration',
        label: 'Duration (mins)',
        type: 'number' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'category_id',
        label: 'Category',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.serviceCategories.map(c => ({
          label: c.name,
          value: c.guid
        })),
        colClass: 'col-12',
      },
      {
        key: 'service_type_id',
        label: 'Service Type',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.serviceTypes.map(c => ({
          label: c.name,
          value: c.guid
        })),
        colClass: 'col-12',
      },
    ];
  }

  onAdd(): void {
    this.getServiceCategories();
    this.getServiceTypes();

    this._crudModal.open({
      mode: 'create',
      title: 'Add Service',
      fields: this.getServiceFields(),
      submitFn: (data) => this._servicesApi.addService({ ...data, guid: uuidv4() }),
      onSuccess: () => this.getServices(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      console.log('Viewing Modal')
      this._crudModal.open({
        mode: 'read',
        title: 'Service Details',
        fields: this.getServiceFields(),
        loader: () =>
          this._servicesApi
            .getServiceSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.servicesSingle)),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Service',
        fields: this.getServiceFields(),
        loader: () =>
          this._servicesApi
            .getServiceSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.servicesSingle)),
        submitFn: (formData) => this._servicesApi.updateService({ ...formData, guid: data.guid }),
        onSuccess: () => this.getServices(),
      });
    }
  }

  getServices() {
    this._servicesApi.getPaginatedServices(
      this.skip,
      this.take,
      undefined,
      [{ created_at: SortEnumType.Desc }]
    ).subscribe((res: any) => {
      this.services = res.data?.servicesPaginated?.items || [];
    });
  }

  getServiceCategories() {
    this._servicesApi.getAllServiceCategories().subscribe(res => {
      this.serviceCategories = res;
    });

  }

  getServiceTypes() {
    this._servicesApi.getAllServiceTypes().subscribe(res => {
      this.serviceTypes = res;
    });
  }
}
