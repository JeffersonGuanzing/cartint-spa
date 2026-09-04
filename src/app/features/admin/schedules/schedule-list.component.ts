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
import { ScheduleApiService } from './schedule.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { Employees, SortEnumType } from '../../../graphql/graphql';
import { StaffApi } from '../staff/staff.api';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './schedule-list.component.html',
  styleUrl: './schedule-list.component.scss',
})
export class ScheduleListComponent implements OnInit {
  constructor(
    private _scheduleApi: ScheduleApiService,
    private _crudModal: CrudModalService,
    private _staffApi: StaffApi,
  ) {}

  ngOnInit(): void {
    this.getStaff();
    this.getSchedules();
  }

  employees: any[] = [];
  schedules: any[] = [];
  skip = 0;
  take = 50;

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Schedules' },
  ];

  columns: ColumnDef[] = [
    { field: 'employee_name', header: 'Employee', sortable: true },
    { field: 'work_date', header: 'Work Date', sortable: true },
    { field: 'start_time', header: 'Start Time', sortable: true },
    { field: 'end_time', header: 'End Time' },
    { field: 'notes', header: 'Notes', sortable: true },
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-user-edit', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
  ];

  private getScheduleFields(): any[] {
    return [
      {
        key: 'employee_id',
        label: 'Employee',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: (this.employees ?? []).map((t) => ({
          label: `${t.full_name}`,
          value: t.guid,
        })),
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'work_date',
        label: 'Work Date',
        type: 'date' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'start_time',
        label: 'Start Time',
        type: 'time' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'end_time',
        label: 'End Time',
        type: 'time' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text' as const,
        colClass: 'col-12',
      },
    ];
  }

  onAdd(): void {
    this._staffApi.getAllStaff().subscribe((res: any[]) => {
      this.employees = res ?? [];
      this._crudModal.open({
        mode: 'create',
        title: 'Add Employee Schedule',
        fields: this.getScheduleFields(),
        submitFn: (data) => {
          const payload = this.createSchedulePayload({
            ...data,
            guid: uuidv4(),
          });
          return this._scheduleApi.addEmployeeSchedules(payload);
        },
        onSuccess: () => this.getSchedules(),
      });
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._staffApi.getAllStaff().subscribe((res: any[]) => {
        this.employees = res ?? [];
        this._crudModal.open({
          mode: 'read',
          title: 'Schedule Details',
          fields: this.getScheduleFields(),
          loader: () =>
            this._scheduleApi
              .getEmployeeSchedulesSingle({ guid: { eq: data.guid } })
              .pipe(
                map(({ data: res }: any) =>
                  this.mapScheduleToForm(res.employeeSchedulesSingle),
                ),
              ),
        });
      });
    }

    if (action === 'Edit') {
      this._staffApi.getAllStaff().subscribe((res: any[]) => {
        this.employees = res ?? [];
        this._crudModal.open({
          mode: 'update',
          title: 'Edit Schedule',
          fields: this.getScheduleFields(),
          loader: () =>
            this._scheduleApi
              .getEmployeeSchedulesSingle({ guid: { eq: data.guid } })
              .pipe(
                map(({ data: res }: any) =>
                  this.mapScheduleToForm(res.employeeSchedulesSingle),
                ),
              ),
          submitFn: (formData) => {
            const payload = this.createSchedulePayload({
              ...formData,
              guid: data.guid,
            });
            return this._scheduleApi.updateEmployeeSchedules(payload);
          },
          onSuccess: () => this.getSchedules(),
        });
      });
    }
  }

  getSchedules(): void {
    this._scheduleApi
      .getPaginatedEmployeeSchedules(this.skip, this.take, undefined, [
        { created_at: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        const items = res.data?.employeeSchedulesPaginated?.items || [];
        this.schedules = this.hydrateScheduleEmployeeNames(items);
      });
  }

  private hydrateScheduleEmployeeNames(schedules: any[]): any[] {
    return schedules.map((schedule) => ({
      ...schedule,
      employee_name:
        this.employees.find(
          (employee) => employee.guid === schedule.employee_id,
        )?.full_name ?? schedule.employee_id,
    }));
  }

  private mapScheduleToForm(schedule: any): any {
    if (!schedule) return schedule;

    const toDate = (value: any): Date | null => {
      if (!value) return null;
      if (value instanceof Date) return value;
      const date = new Date(value);
      if (!isNaN(date.getTime())) return date;

      const parts = (value as string).split(':').map(Number);
      if (parts.length >= 2) {
        const result = new Date();
        result.setHours(parts[0], parts[1], parts[2] ?? 0, 0);
        return result;
      }
      return null;
    };

    return {
      ...schedule,
      work_date: toDate(schedule.work_date),
      start_time: toDate(schedule.start_time),
      end_time: toDate(schedule.end_time),
    };
  }

  private createSchedulePayload(data: any): any {
    const payload = { ...data };

    if (payload.work_date instanceof Date) {
      payload.work_date = `${payload.work_date.getFullYear()}-${('0' + (payload.work_date.getMonth() + 1)).slice(-2)}-${('0' + payload.work_date.getDate()).slice(-2)}`;
    }

    const formatLocalTime = (value: any) => {
      if (value instanceof Date) {
        return `${('0' + value.getHours()).slice(-2)}:${('0' + value.getMinutes()).slice(-2)}:${('0' + value.getSeconds()).slice(-2)}`;
      }
      return value;
    };

    payload.start_time = formatLocalTime(payload.start_time);
    payload.end_time = formatLocalTime(payload.end_time);

    return payload;
  }

  getStaff() {
    this._staffApi.getAllStaff().subscribe((res: any[]) => {
      console.log('Staff API response:', res);
      this.employees = res ?? [];
      this.schedules = this.hydrateScheduleEmployeeNames(this.schedules);
    });
  }
}
