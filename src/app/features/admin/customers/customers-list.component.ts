import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb, RowActionEvent } from '../../../shared/components/index';
import { v4 as uuidv4 } from 'uuid';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { CustomerApi } from './customer.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.scss'
})
export class CustomersListComponent implements OnInit {

  customers: any[] = [];
  skip = 0;
  take = 50;

  constructor(
    private _customerApi: CustomerApi,
    private _crudModal: CrudModalService
  ) { }

  ngOnInit(): void {
    this.getCustomers();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Customers' }
  ];

  columns: ColumnDef[] = [
    { field: 'first_name', header: 'First Name', sortable: true },
    { field: 'last_name', header: 'Last Name', sortable: true },
    { field: 'email', header: 'Email', sortable: true },
    { field: 'phone', header: 'Phone' },
    { field: 'city', header: 'City', sortable: true },
    { field: 'vehicles_count', header: 'Vehicles' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-user-edit', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' }
  ];

  private getCustomerFields(): any[] {
    return [
      {
        key: 'first_name',
        label: 'First Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'last_name',
        label: 'Last Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'email',
        label: 'Email',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'phone',
        label: 'Phone Number',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'address',
        label: 'Address',
        type: 'text' as const,
        colClass: 'col-12',
      },
      {
        key: 'city',
        label: 'City',
        type: 'text' as const,
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'postal_code',
        label: 'Postal Code',
        type: 'text' as const,
        colClass: 'col-12 md:col-6',
      }
    ];
  }

  onAdd(): void {
    this._crudModal.open({
      mode: 'create',
      title: 'Add Customer',
      fields: this.getCustomerFields(),
      submitFn: (data) => {
        const payload = { ...data, guid: uuidv4() };
        return this._customerApi.addCustomer(payload);
      },
      onSuccess: () => this.getCustomers(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Customer Details',
        fields: this.getCustomerFields(),
        loader: () =>
          this._customerApi
            .getCustomerSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.customersSingle)),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Customer',
        fields: this.getCustomerFields(),
        loader: () =>
          this._customerApi
            .getCustomerSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => res.customersSingle)),
        submitFn: (formData) => {
          const payload = { ...formData, guid: data.guid };
          return this._customerApi.updateCustomer(payload);
        },
        onSuccess: () => this.getCustomers(),
      });
    }
  }

  getCustomers(): void {
    this._customerApi.getPaginatedCustomers(
      this.skip,
      this.take,
      undefined,
      [{ created_at: SortEnumType.Desc }]
    ).subscribe((res: any) => {
      this.customers = (res.data?.customersPaginated?.items || []).map((c: any) => ({
        ...c,
        vehicles_count: c.vehicles?.length || 0
      }));
    });
  }
}
