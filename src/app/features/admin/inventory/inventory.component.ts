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
import { InventoryApi } from './inventory.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss',
})
export class InventoryComponent implements OnInit {
  inventory: any[] = [];
  skip = 0;
  take = 50;

  constructor(
    private _inventoryApi: InventoryApi,
    private _crudModal: CrudModalService,
  ) {}

  ngOnInit(): void {
    this.getInventory();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Inventory' },
  ];

  columns: ColumnDef[] = [
    { field: 'item_name', header: 'Item Name', sortable: true },
    { field: 'description', header: 'Description', sortable: true },
    { field: 'quantity_in_stock', header: 'Quantity', sortable: true },
    { field: 'reorder_level', header: 'Reorder Level' },
    { field: 'unit_cost', header: 'Unit Cost', sortable: true },
    { field: 'supplier', header: 'Supplier', sortable: true },
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
  ];

  private getInventoryFields(): any[] {
    return [
      {
        key: 'item_name',
        label: 'Item Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'textarea' as const,
        colClass: 'col-12',
      },
      {
        key: 'quantity_in_stock',
        label: 'Quantity in Stock',
        type: 'number' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'reorder_level',
        label: 'Reorder Level',
        type: 'number' as const,
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'unit_cost',
        label: 'Unit Cost',
        type: 'number' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'unit_of_measure',
        label: 'Unit of Measure',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'supplier',
        label: 'Supplier',
        type: 'text' as const,
        colClass: 'col-12',
      },
      {
        key: 'last_restocked',
        label: 'Last Restocked',
        type: 'date' as const,
        colClass: 'col-12 md:col-6',
      },
    ];
  }

  private formatPayload(data: any): any {
    const payload = { ...data };
    if (payload.last_restocked) {
      if (payload.last_restocked instanceof Date) {
        payload.last_restocked = payload.last_restocked
          .toISOString()
          .split('T')[0];
      } else if (
        typeof payload.last_restocked === 'string' &&
        payload.last_restocked.length > 10
      ) {
        payload.last_restocked = payload.last_restocked.split('T')[0];
      }
    }
    return payload;
  }

  private formatLoadedData(data: any): any {
    const formatted = { ...data };
    if (formatted.last_restocked) {
      if (typeof formatted.last_restocked === 'string') {
        formatted.last_restocked = formatted.last_restocked.split('T')[0];
      }
    }
    return formatted;
  }

  onAdd(): void {
    this._crudModal.open({
      mode: 'create',
      title: 'Add Inventory Item',
      fields: this.getInventoryFields(),
      submitFn: (data) => {
        const formattedData = this.formatPayload(data);
        const payload = { ...formattedData, guid: uuidv4() };
        return this._inventoryApi.addInventory(payload);
      },
      onSuccess: () => this.getInventory(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Inventory Details',
        fields: this.getInventoryFields(),
        loader: () =>
          this._inventoryApi
            .getInventorySingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.inventorySingle),
              ),
            ),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Inventory Item',
        fields: this.getInventoryFields(),
        loader: () =>
          this._inventoryApi
            .getInventorySingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.inventorySingle),
              ),
            ),
        submitFn: (formData) => {
          const formattedData = this.formatPayload(formData);
          const payload = { ...formattedData, guid: data.guid };
          return this._inventoryApi.updateInventory(payload);
        },
        onSuccess: () => this.getInventory(),
      });
    }
  }

  getInventory(): void {
    this._inventoryApi
      .getPaginatedInventory(this.skip, this.take, undefined, [
        { created_at: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        this.inventory = res.data?.inventoryPaginated?.items || [];
      });
  }
}
