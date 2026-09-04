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
import { InventoryUsageApi } from './inventory-usage.api';
import { InventoryApi } from '../inventory/inventory.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';

@Component({
  selector: 'app-inventory-usage',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './inventory-usage.component.html',
  styleUrl: './inventory-usage.component.scss',
})
export class InventoryUsageComponent implements OnInit {
  inventoryUsage: any[] = [];
  skip = 0;
  take = 50;
  inventoryItems: any[] = [];

  constructor(
    private _inventoryUsageApi: InventoryUsageApi,
    private _inventoryApi: InventoryApi,
    private _crudModal: CrudModalService,
  ) {}

  ngOnInit(): void {
    this.loadInventoryItems();
    this.getInventoryUsage();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Inventory Usage' },
  ];

  columns: ColumnDef[] = [
    { field: 'item_name', header: 'Item', sortable: true },
    { field: 'quantity_used', header: 'Quantity Used', sortable: true },
    { field: 'usage_date', header: 'Usage Date', sortable: true },
    { field: 'booking_id', header: 'Booking ID' },
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
  ];

  private getInventoryUsageFields(): any[] {
    return [
      {
        key: 'inventory_id',
        label: 'Inventory Item',
        type: 'dropdown' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
        options: this.inventoryItems.map((item) => ({
          label: item.item_name,
          value: item.guid,
        })),
      },
      {
        key: 'quantity_used',
        label: 'Quantity Used',
        type: 'number' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'usage_date',
        label: 'Usage Date',
        type: 'date' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'booking_id',
        label: 'Booking ID (Optional)',
        type: 'text' as const,
        colClass: 'col-12 md:col-6',
      },
    ];
  }

  private loadInventoryItems(): void {
    this._inventoryApi.getAllInventory().subscribe((items) => {
      this.inventoryItems = items;
    });
  }

  private formatPayload(data: any): any {
    const payload = { ...data };
    payload.booking_id =
      payload.booking_id || '00000000-0000-0000-0000-000000000000';

    if (payload.usage_date) {
      if (payload.usage_date instanceof Date) {
        payload.usage_date = payload.usage_date.toISOString();
      } else if (
        typeof payload.usage_date === 'string' &&
        payload.usage_date.length === 10
      ) {
        payload.usage_date = payload.usage_date + 'T00:00:00Z';
      }
    }
    return payload;
  }

  private formatLoadedData(data: any): any {
    const formatted = { ...data };
    if (formatted.usage_date) {
      if (typeof formatted.usage_date === 'string') {
        formatted.usage_date = formatted.usage_date.split('T')[0];
      }
    }
    return formatted;
  }

  onAdd(): void {
    // Ensure inventory items are loaded before opening modal
    if (this.inventoryItems.length === 0) {
      this.loadInventoryItems();
    }
    this._crudModal.open({
      mode: 'create',
      title: 'Add Inventory Usage',
      fields: this.getInventoryUsageFields(),
      submitFn: (data) => {
        const formattedData = this.formatPayload(data);
        const payload = { ...formattedData, guid: uuidv4() };
        return this._inventoryUsageApi.addInventoryUsage(payload);
      },
      onSuccess: () => this.getInventoryUsage(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Inventory Usage Details',
        fields: this.getInventoryUsageFields(),
        loader: () =>
          this._inventoryUsageApi
            .getInventoryUsageSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.inventoryUsageSingle),
              ),
            ),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Inventory Usage',
        fields: this.getInventoryUsageFields(),
        loader: () =>
          this._inventoryUsageApi
            .getInventoryUsageSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.inventoryUsageSingle),
              ),
            ),
        submitFn: (formData) => {
          const formattedData = this.formatPayload(formData);
          const payload = { ...formattedData, guid: data.guid };
          return this._inventoryUsageApi.updateInventoryUsage(payload);
        },
        onSuccess: () => this.getInventoryUsage(),
      });
    }
  }

  getInventoryUsage(): void {
    this._inventoryUsageApi
      .getPaginatedInventoryUsage(this.skip, this.take, undefined, [
        { usage_date: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        this.inventoryUsage = res.data?.inventoryUsagePaginated?.items || [];
      });
  }
}
