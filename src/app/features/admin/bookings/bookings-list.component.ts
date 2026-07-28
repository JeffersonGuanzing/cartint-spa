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
import { Validators } from '@angular/forms';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { BookingApiService } from './booking.api.service';
import { StaffApi } from '../staff/staff.api';
import { map } from 'rxjs';
import { SortEnumType, Status } from '../../../graphql/graphql';
import { v4 as uuidv4 } from 'uuid';

interface BookingVM {
  guid: string;
  customer_name: string;
  service_date: string;
  service_time: string;
  service_location: string;
  longitude: number;
  latitude: number | null;
  status: string;
  total_amount: number;
}

interface Employee {
  guid: string;
  full_name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-bookings-list',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './bookings-list.component.html',
  styleUrl: './bookings-list.component.scss',
})
export class BookingsListComponent implements OnInit {
  bookings: BookingVM[] = [];
  status: Status[] = [];
  employees: Employee[] = [];

  skip = 0;
  take = 50;

  constructor(
    private _bookingApi: BookingApiService,
    private _crudModal: CrudModalService,
    private _staffApi: StaffApi,
  ) {}

  ngOnInit(): void {
    this.getBookings();
    this.getStatuses();
    this.getEmployees();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Bookings' },
  ];

  columns: ColumnDef[] = [
    { field: 'customer_name', header: 'Customer', sortable: true },
    { field: 'service_date', header: 'Date', type: 'date', sortable: true },
    { field: 'service_time', header: 'Time', type: 'time' },
    { field: 'service_location', header: 'Location' },
    { field: 'status', header: 'Status', type: 'badge' },
    {
      field: 'total_amount',
      header: 'Total',
      type: 'currency',
      sortable: true,
    },
  ];

  private getBookingFields(): any[] {
    return [
      // Customer info
      {
        key: 'customer.first_name',
        label: 'First Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'customer.last_name',
        label: 'Last Name',
        type: 'text' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },

      // Schedule
      {
        key: 'service_date',
        label: 'Service Date',
        type: 'date' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'service_time',
        label: 'Service Time',
        type: 'time' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
      },

      // Location (full width — likely a longer text field)
      {
        key: 'service_location',
        label: 'Service Location',
        type: 'text' as const,
        colClass: 'col-12',
      },

      // Status & assignment
      {
        key: 'status_id',
        label: 'Status',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.status.map((t) => ({
          label: t.status1,
          value: t.guid,
        })),
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'employee_id',
        label: 'Assign Tinter',
        type: 'dropdown' as const,
        validators: [Validators.required],
        options: this.employees.map((t) => ({
          label: `${t.full_name}`,
          value: t.guid,
        })),
        colClass: 'col-12 md:col-6',
      },

      // Financials
      {
        key: 'total_amount',
        label: 'Total Amount',
        type: 'currency' as const,
        currencyCode: 'PHP',
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'deposit_amount',
        label: 'Deposit Amount',
        type: 'currency' as const,
        currencyCode: 'PHP',
        colClass: 'col-12 md:col-6',
      },

      // Notes (full width — free text usually needs more room)
      {
        key: 'notes',
        label: 'Notes',
        type: 'text' as const,
        colClass: 'col-12',
      },
      {
        key: 'cancellation_reason',
        label: 'Cancellation Reason',
        type: 'text' as const,
        colClass: 'col-12',
      },
    ];
  }

  actions: ActionDef[] = [
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      severity: 'info',
      tooltip: 'Edit Booking',
    },
    {
      label: 'View',
      icon: 'pi pi-eye',
      severity: 'success',
      tooltip: 'View Details',
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      severity: 'danger',
      tooltip: 'Cancel Booking',
    },
  ];

  onAdd(): void {
    this._crudModal.open({
      mode: 'create',
      title: 'Add Booking',
      fields: this.getBookingFields(),
      submitFn: (data) => {
        const payload = this.buildBookingPayloadFromForm(data, uuidv4());
        payload.longitude = 0;
        payload.latitude = null;
        return this._bookingApi.addBooking(payload);
      },
      onSuccess: () => this.getBookings(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Booking Details',
        fields: this.getBookingFields(),
        loader: () =>
          this._bookingApi
            .getBookingSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data }: any) =>
                this.flattenBookingForForm(data.bookingSingle),
              ),
            ),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Booking',
        fields: this.getBookingFields(),
        loader: () =>
          this._bookingApi
            .getBookingSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data }: any) =>
                this.flattenBookingForForm(data.bookingSingle),
              ),
            ),
        submitFn: (formData) => {
          const payload = this.buildBookingPayloadFromForm(formData, data.guid);
          payload.longitude = data.longitude;
          payload.latitude = data.latitude;
          return this._bookingApi.updateBooking(payload);
        },
        onSuccess: () => this.getBookings(),
      });
    }
  }

  private flattenBookingForForm(booking: any): any {
    if (!booking) return {};

    let parsedDate = null;
    if (booking.service_date) {
      const [year, month, day] = booking.service_date.split('-');
      parsedDate = new Date(
        parseInt(year, 10),
        parseInt(month, 10) - 1,
        parseInt(day, 10),
      );
    }

    let parsedTime = null;
    if (booking.service_time) {
      const [hours, minutes] = booking.service_time.split(':');
      parsedTime = new Date();
      parsedTime.setHours(parseInt(hours, 10));
      parsedTime.setMinutes(parseInt(minutes, 10));
      parsedTime.setSeconds(0);
    }

    return {
      'customer.first_name': booking.customer?.first_name ?? '',
      'customer.last_name': booking.customer?.last_name ?? '',
      service_date: parsedDate,
      service_time: parsedTime,
      service_location: booking.service_location ?? '',
      status_id: booking.status?.guid ?? '',
      total_amount: booking.total_amount ?? 0,
      deposit_amount: booking.deposit_amount ?? 0,
      employee_id: booking.employee_id,
      notes: booking.notes,
      cancellation_reason: booking.cancellation_reason,
      guid: booking.guid,
    };
  }

  private buildBookingPayloadFromForm(formData: any, guid?: string): any {
    const payload: any = {};

    for (const key of Object.keys(formData || {})) {
      let value = formData[key];

      if (key === 'service_date' && value instanceof Date) {
        const year = value.getFullYear();
        const month = (value.getMonth() + 1).toString().padStart(2, '0');
        const day = value.getDate().toString().padStart(2, '0');
        value = `${year}-${month}-${day}`;
      }

      if (key === 'service_time' && value instanceof Date) {
        const hours = value.getHours().toString().padStart(2, '0');
        const mins = value.getMinutes().toString().padStart(2, '0');
        value = `${hours}:${mins}:00`;
      }

      if (key.includes('.')) {
        // Do not include nested objects in the payload.
        // The API expects foreign keys (e.g. status_id, customer_id) instead of nested objects.
        continue;
      } else {
        payload[key] = value;
      }
    }

    if (guid) payload.guid = guid;

    return payload;
  }

  getBookings(): void {
    this._bookingApi
      .getBookingPaginated(this.skip, this.take, undefined, [
        { created_at: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        const rawBookings: any[] = res.data.bookingPaginated.items ?? [];

        this.bookings = rawBookings.map((data: any) => ({
          guid: data.guid!,
          customer_name:
            `${data.customer?.first_name ?? ''} ${data.customer?.last_name ?? ''}`.trim() ||
            'Unknown Customer',
          service_date: data.service_date,
          service_time: data.service_time,
          service_location: data.service_location,
          longitude: data.longitude ?? 0,
          latitude: data.latitude ?? null,
          status: data.status?.status1 ?? 'Unknown',
          total_amount: data.total_amount ?? 0,
          employee_id: data.employee_Id,
          notes: data.notes ?? '',
          cancellation_reason: data.cancellation_reason ?? '',
        }));
      });
  }

  getStatuses(): void {
    this._bookingApi.getAllStatus().subscribe((res) => {
      this.status = res;
    });
  }

  getEmployees(): void {
    this._staffApi.getAllStaff().subscribe((res) => {
      this.employees = res;
    });
  }
}
