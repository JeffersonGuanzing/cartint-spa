import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb, RowActionEvent } from '../../../shared/components/index';
import { v4 as uuidv4 } from 'uuid';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { StaffApi } from './staff.api';
import { Employees, Role, SortEnumType } from '../../../graphql/graphql';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';

@Component({
  selector: 'app-staff-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './staff-list.component.html',
  styleUrl: './staff-list.component.scss'
})
export class StaffListComponent implements OnInit {

  employees: Employees[] = [];
  roles: Role[] = [];

  skip = 0;
  take = 50;

  constructor(
    private _staffApi: StaffApi,
    private _crudModal: CrudModalService
  ) { }

  ngOnInit(): void {
    this.getStaff();
    this.getStaffRoles();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Staff' }
  ];

  columns: ColumnDef[] = [
    { field: 'first_name', header: 'First Name', sortable: true },
    { field: 'last_name', header: 'Last Name', sortable: true },
    { field: 'email', header: 'Email' },
    { field: 'phone', header: 'Phone Number' },
    { field: 'hire_date', header: 'Hire Date', type: 'date' },
    { field: 'role.name', header: 'Role', sortable: true },
    { field: 'is_active', header: 'Active', type: 'boolean' }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-user-edit', severity: 'info' },
    { label: 'Schedule', icon: 'pi pi-calendar', severity: 'success' }
  ];

  private getStaffFields(): any[] {
    return [
      {
        key: 'email',
        label: 'Email Address',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12',
      },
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
        key: 'phone',
        label: 'Phone Number',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12',
      },
      {
        key: 'hire_date',
        label: 'Hire Date',
        type: 'date' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'hourly_rate',
        label: 'Hourly Rate',
        type: 'number' as const,
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'role_id',
        label: 'Role',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.roles.map(c => ({
          label: c.name,
          value: c.guid
        })),
        colClass: 'col-12 md:col-6',
      }
    ];
  }

  onAdd(): void {
    this.getStaff();
    this.getStaffRoles();

    this._crudModal.open({
      mode: 'create',
      title: 'Add Staff',
      fields: this.getStaffFields(),
      submitFn: (data) => {
        const payload = { ...data, guid: uuidv4() };

        if (payload.hire_date) {
          const d = new Date(payload.hire_date);
          payload.hire_date = `${d.getFullYear()}-${('0' + (d.getMonth() + 1)).slice(-2)}-${('0' + d.getDate()).slice(-2)}`;
        }

        return this._staffApi.addStaff(payload);
      },
      onSuccess: () => this.getStaff(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      console.log('Viewing Modal')
      this._crudModal.open({
        mode: 'read',
        title: 'Staff Details',
        fields: this.getStaffFields(),
        loader: () =>
          this._staffApi
            .getStaffSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => ({
              ...res.employeeSingle,
              hire_date: res.employeeSingle?.hire_date ? new Date(res.employeeSingle.hire_date) : null
            }))),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Staff',
        fields: this.getStaffFields(),
        loader: () =>
          this._staffApi
            .getStaffSingle({ guid: { eq: data.guid } })
            .pipe(map(({ data: res }: any) => ({
              ...res.employeeSingle,
              hire_date: res.employeeSingle?.hire_date ? new Date(res.employeeSingle.hire_date) : null
            }))),
        submitFn: (formData) => {
          const payload = { ...formData, guid: data.guid };
          if (payload.hire_date) {
            const d = new Date(payload.hire_date);
            payload.hire_date = `${d.getFullYear()}-${('0' + (d.getMonth() + 1)).slice(-2)}-${('0' + d.getDate()).slice(-2)}`;
          }
          return this._staffApi.updateStaff(payload);
        },
        onSuccess: () => this.getStaff(),
      });
    }
  }

  getStaff() {
    this._staffApi.getPaginatedStaff(
      this.skip,
      this.take,
      undefined,
      [{ created_at: SortEnumType.Desc }]
    ).subscribe((res: any) => {
      this.employees = (res.data?.employeePaginated?.items || []).map((emp: any) => ({
        ...emp,
        hire_date: emp.hire_date ? new Date(emp.hire_date) : null
      }));
    });
  }

  getStaffRoles() {
    this._staffApi.getAllStaffRole().subscribe(res => {
      this.roles = res;
    });

  }
}
