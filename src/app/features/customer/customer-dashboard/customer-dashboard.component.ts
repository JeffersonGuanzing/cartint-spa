import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ColumnDef, Breadcrumb } from '../../../shared/components/index';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CalendarModule } from 'primeng/calendar';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { BookingApiService } from '../../admin/bookings/booking.api.service';
import { VehicleApi } from '../../admin/vehicles/vehicle.api';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
import { SortEnumType } from '../../../graphql/graphql';
import { firstValueFrom } from 'rxjs';

interface TimeSlot {
  time: string;
  period: 'morning' | 'afternoon';
  available: boolean;
}

@Component({
  selector: 'app-customer-dashboard',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    PageHeaderComponent,
    DataTableComponent,
    CardModule,
    ButtonModule,
    DialogModule,
    CalendarModule,
    ToastModule,
  ],
  templateUrl: './customer-dashboard.component.html',
  styleUrl: './customer-dashboard.component.scss',
  providers: [MessageService],
})
export class CustomerDashboardComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Customer', route: '/customer' },
    { label: 'Dashboard' },
  ];

  recentBookings: any[] = [];
  loading = true;
  error: string | null = null;

  // My Vehicles card state (replaces loyalty/membership)
  vehicles: any[] = [];
  vehiclesLoading = true;
  vehiclesError: string | null = null;

  // Next Service (upcoming) card state
  nextBooking: any | null = null;
  nextBookingLoading = true;
  rescheduleDisabledReason: string | null = null;

  // Reschedule dialog state
  showRescheduleDialog = false;
  rescheduleDate: Date | null = null;
  rescheduleTime: string | null = null;
  rescheduleLoading = signal<boolean>(false);
  rescheduleError: string | null = null;
  rescheduleSuccess: string | null = null;

  // Calendar helpers (mirrors customer-booking flow)
  currentMonth = signal<Date>(new Date());
  readonly timeSlots: TimeSlot[] = [
    { time: '08:00 AM', period: 'morning', available: true },
    { time: '09:30 AM', period: 'morning', available: true },
    { time: '11:00 AM', period: 'morning', available: false },
    { time: '01:00 PM', period: 'afternoon', available: true },
    { time: '02:30 PM', period: 'afternoon', available: true },
  ];

  columns: ColumnDef[] = [
    { field: 'service_date', header: 'Date', type: 'date', sortable: true },
    { field: 'total_amount', header: 'Amount', type: 'currency', sortable: true },
    { field: 'status', header: 'Status', type: 'badge' },
  ];

  constructor(
    private _bookingApi: BookingApiService,
    private _vehicleApi: VehicleApi,
    private _authService: KeycloakAuthService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loadRecentBookings();
    this.loadNextBooking();
    this.loadVehicles();
  }

  loadRecentBookings(): void {
    this.loading = true;
    this.error = null;

    const userId = this._authService.getUserId();
    if (!userId) {
      this.loading = false;
      this.error = 'Unable to identify your account. Please sign in again.';
      this.recentBookings = [];
      return;
    }

    this._bookingApi
      .getBookingPaginated(
        0,
        5,
        { customer_id: { eq: userId } },
        [{ service_date: SortEnumType.Desc }]
      )
      .subscribe({
        next: (res: any) => {
          const items: any[] = res?.data?.bookingPaginated?.items ?? [];
          this.recentBookings = items.map((b: any) => ({
            guid: b.guid,
            service_date: b.service_date,
            service_time: b.service_time,
            service_location: b.service_location,
            total_amount: b.total_amount ?? 0,
            status: b.status?.status1 ?? 'Unknown',
            status_guid: b.status?.guid,
            latitude: b.latitude,
            longitude: b.longitude,
          }));
          this.loading = false;
        },
        error: (err: any) => {
          console.error('Failed to load recent bookings', err);
          this.error = err?.message ?? 'Failed to load your bookings. Please try again.';
          this.loading = false;
        },
      });
  }

  // Keep full list for backend-driven availability
  allCustomerBookings: any[] = [];

  loadNextBooking(): void {
    this.nextBookingLoading = true;
    this.rescheduleDisabledReason = null;
    const userId = this._authService.getUserId();
    if (!userId) {
      this.nextBookingLoading = false;
      this.nextBooking = null;
      this.rescheduleDisabledReason = 'Please sign in to view your next service.';
      return;
    }

    // Fetch up to 50 to find the nearest future eligible booking and to drive slot availability
    this._bookingApi
      .getBookingPaginated(
        0,
        50,
        { customer_id: { eq: userId } },
        [{ service_date: SortEnumType.Asc }]
      )
      .subscribe({
        next: (res: any) => {
          const items: any[] = res?.data?.bookingPaginated?.items ?? [];
          const mapped = items.map((b: any) => ({
            guid: b.guid,
            service_date: b.service_date, // YYYY-MM-DD
            service_time: b.service_time, // HH:mm:ss
            service_location: b.service_location,
            total_amount: b.total_amount ?? 0,
            status: b.status?.status1 ?? 'Unknown',
            status_guid: b.status?.guid,
            latitude: b.latitude,
            longitude: b.longitude,
          }));

          this.allCustomerBookings = mapped;

          const eligible = this.filterEligibleForReschedule(mapped);
          // Next service = earliest upcoming eligible (Asc already)
          const todayStr = this.todayLocalDateStr();
          const upcoming = eligible
            .filter((b) => b.service_date >= todayStr)
            .sort((a, b) => a.service_date.localeCompare(b.service_date) || (a.service_time || '').localeCompare(b.service_time || ''));

          if (upcoming.length > 0) {
            this.nextBooking = upcoming[0];
            this.rescheduleDisabledReason = null;
          } else if (eligible.length === 0 && mapped.length > 0) {
            this.nextBooking = null;
            // Check why none eligible
            const hasPastOnly = mapped.every((b) => b.service_date < todayStr);
            const hasIneligibleStatus = mapped.every((b) => this.isIneligibleStatus(b.status));
            if (hasIneligibleStatus) this.rescheduleDisabledReason = 'No reschedulable bookings — all bookings are Completed or Cancelled.';
            else if (hasPastOnly) this.rescheduleDisabledReason = 'No upcoming bookings to reschedule.';
            else this.rescheduleDisabledReason = 'No bookings eligible for rescheduling.';
          } else {
            this.nextBooking = null;
            this.rescheduleDisabledReason = mapped.length === 0 ? 'No bookings yet. Book a service to get started.' : 'No upcoming bookings to reschedule.';
          }
          this.nextBookingLoading = false;
        },
        error: (err: any) => {
          console.error('Failed to load next booking', err);
          this.nextBookingLoading = false;
          this.nextBooking = null;
          this.rescheduleDisabledReason = 'Failed to load next service.';
        },
      });
  }

  // --- My Vehicles (real data, customer-owned) ---
  loadVehicles(): void {
    this.vehiclesLoading = true;
    this.vehiclesError = null;
    const userId = this._authService.getUserId();
    if (!userId) {
      this.vehiclesLoading = false;
      this.vehiclesError = 'Unable to identify your account.';
      this.vehicles = [];
      return;
    }
    this._vehicleApi
      .getPaginatedVehicle(
        0,
        50,
        { customer_id: { eq: userId } },
        [{ updated_at: SortEnumType.Desc }, { created_at: SortEnumType.Desc }]
      )
      .subscribe({
        next: (res: any) => {
          const items: any[] = res?.data?.vehiclePaginated?.items ?? [];
          this.vehicles = items.map((v: any) => ({
            guid: v.guid,
            make: v.make,
            model: v.model,
            year: v.year,
            color: v.color,
            license_plate: v.license_plate,
            vehicle_type: v.vehicle_type,
            created_at: v.created_at,
            updated_at: v.updated_at,
          }));
          this.vehiclesLoading = false;
        },
        error: (err: any) => {
          console.error('Failed to load vehicles', err);
          this.vehiclesError = err?.message ?? 'Failed to load vehicles.';
          this.vehiclesLoading = false;
        },
      });
  }

  get vehicleCount(): number {
    return this.vehicles.length;
  }

  get latestVehicle(): any | null {
    if (!this.vehicles.length) return null;
    // updated_at Desc already, first is most recently used/updated
    return this.vehicles[0];
  }

  get latestVehicleLabel(): string {
    const v = this.latestVehicle;
    if (!v) return '—';
    const parts = [v.make, v.model].filter(Boolean);
    return parts.length ? parts.join(' ') : 'Vehicle';
  }

  retryVehicles(): void {
    this.loadVehicles();
  }

  private filterEligibleForReschedule(bookings: any[]): any[] {
    return bookings.filter((b) => !this.isIneligibleStatus(b.status));
  }

  private isIneligibleStatus(status: string): boolean {
    const ineligible = ['completed', 'cancelled', 'canceled', 'done', 'closed', 'refunded', 'no-show'];
    return ineligible.includes((status || '').toLowerCase());
  }

  private todayLocalDateStr(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // --- Display helpers for Next Service card ---
  get nextServiceDateLabel(): string {
    if (!this.nextBooking) return '—';
    try {
      const [y, m, day] = this.nextBooking.service_date.split('-').map(Number);
      const d = new Date(y, m - 1, day);
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch {
      return this.nextBooking.service_date;
    }
  }

  get nextServiceTimeLabel(): string {
    if (!this.nextBooking?.service_time) return '';
    const t = this.formatTo12Hour(this.nextBooking.service_time);
    return t;
  }

  private formatTo12Hour(time: string): string {
    if (!time) return '';
    const [hStr, mStr] = time.split(':');
    let h = parseInt(hStr, 10);
    const m = mStr ?? '00';
    const period = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m.padStart(2, '0')} ${period}`;
  }

  // --- Reschedule dialog ---
  openReschedule(): void {
    if (!this.nextBooking) return;
    this.rescheduleError = null;
    this.rescheduleSuccess = null;
    // Pre-fill with current booking date/time
    const [y, m, d] = this.nextBooking.service_date.split('-').map(Number);
    this.rescheduleDate = new Date(y, m - 1, d);
    this.currentMonth.set(new Date(y, m - 1, 1));
    this.rescheduleTime = this.formatTo12Hour(this.nextBooking.service_time);
    // If current time is unavailable (e.g., 11:00 AM), clear selection to force new choice
    const slot = this.timeSlots.find((s) => s.time === this.rescheduleTime);
    if (slot && !slot.available) this.rescheduleTime = null;
    this.showRescheduleDialog = true;
  }

  closeReschedule(): void {
    this.showRescheduleDialog = false;
    this.rescheduleError = null;
    this.rescheduleSuccess = null;
  }

  // Calendar helpers (same as customer-booking)
  get calendarTitle(): string {
    const d = this.currentMonth();
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }
  get calendarWeekdays(): string[] {
    return ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  }
  get calendarDays(): any[] {
    const current = this.currentMonth();
    const year = current.getFullYear();
    const month = current.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let startDow = firstDay.getDay() - 1;
    if (startDow < 0) startDow = 6;
    const days: any[] = [];
    const prevLastDay = new Date(year, month, 0).getDate();
    for (let i = startDow - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevLastDay - i);
      days.push({ day: prevLastDay - i, currentMonth: false, isPast: d < today, date: d });
    }
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const d = new Date(year, month, i);
      days.push({ day: i, currentMonth: true, isToday: d.getTime() === today.getTime(), isPast: d < today, date: d });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      days.push({ day: i, currentMonth: false, isPast: false, date: d });
    }
    return days;
  }
  isDaySelected(date: Date): boolean {
    if (!this.rescheduleDate) return false;
    return date.getFullYear() === this.rescheduleDate.getFullYear() && date.getMonth() === this.rescheduleDate.getMonth() && date.getDate() === this.rescheduleDate.getDate();
  }
  selectDay(day: any): void {
    if (day.isPast || !day.currentMonth) return;
    this.rescheduleDate = day.date;
    this.rescheduleError = null;
  }
  prevMonth(): void {
    const c = this.currentMonth();
    this.currentMonth.set(new Date(c.getFullYear(), c.getMonth() - 1, 1));
  }
  nextMonth(): void {
    const c = this.currentMonth();
    this.currentMonth.set(new Date(c.getFullYear(), c.getMonth() + 1, 1));
  }
  selectTime(slot: TimeSlot): void {
    if (!this.isSlotAvailable(slot)) return;
    this.rescheduleTime = slot.time;
    this.rescheduleError = null;
  }

  // Backend-driven availability: booked slots for selected date
  isSlotBooked(slotTime: string): boolean {
    if (!this.rescheduleDate) return false;
    const dateStr = `${this.rescheduleDate.getFullYear()}-${String(this.rescheduleDate.getMonth() + 1).padStart(2, '0')}-${String(this.rescheduleDate.getDate()).padStart(2, '0')}`;
    const slot24 = this.parseTimeSlotTo24h(slotTime);
    if (!slot24) return false;
    return this.allCustomerBookings.some(
      (b) => b.guid !== this.nextBooking?.guid && b.service_date === dateStr && b.service_time === slot24 && !this.isIneligibleStatus(b.status)
    );
  }

  isSlotAvailable(slot: TimeSlot): boolean {
    if (!slot.available) return false;
    if (this.isSlotBooked(slot.time)) return false;
    return true;
  }

  get morningSlots(): TimeSlot[] { return this.timeSlots.filter(s=>s.period==='morning'); }
  get afternoonSlots(): TimeSlot[] { return this.timeSlots.filter(s=>s.period==='afternoon'); }
  get hasAvailableSlotsForDate(): boolean {
    if (!this.rescheduleDate) return false;
    return this.timeSlots.some((s) => this.isSlotAvailable(s));
  }

  private parseTimeSlotTo24h(timeStr: string | null): string | null {
    if (!timeStr) return null;
    const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return null;
    let hours = parseInt(match[1], 10);
    const minutes = match[2];
    const period = match[3].toUpperCase();
    if (period === 'AM' && hours === 12) hours = 0;
    if (period === 'PM' && hours !== 12) hours += 12;
    return `${String(hours).padStart(2, '0')}:${minutes}:00`;
  }

  private validateRescheduleSelection(): boolean {
    if (!this.rescheduleDate || !this.rescheduleTime) {
      this.rescheduleError = 'Please select both a date and a time slot.';
      return false;
    }
    const today = new Date(); today.setHours(0,0,0,0);
    const check = new Date(this.rescheduleDate); check.setHours(0,0,0,0);
    if (check < today) {
      this.rescheduleError = 'Service date cannot be in the past.';
      return false;
    }
    const slot = this.timeSlots.find(s=>s.time===this.rescheduleTime);
    if (!slot || !this.isSlotAvailable(slot)) {
      // Distinguish booked vs hard-unavailable
      if (slot && this.isSlotBooked(slot.time)) {
        this.rescheduleError = 'The selected time slot is already booked. Please choose another time.';
      } else {
        this.rescheduleError = 'The selected time slot is not available. Please choose another time.';
      }
      return false;
    }
    return true;
  }

  async saveReschedule(): Promise<void> {
    if (this.rescheduleLoading()) return;
    if (!this.nextBooking) return;
    if (!this.validateRescheduleSelection()) return;

    const selDate = this.rescheduleDate!;
    const serviceDateStr = `${selDate.getFullYear()}-${String(selDate.getMonth()+1).padStart(2,'0')}-${String(selDate.getDate()).padStart(2,'0')}`;
    const serviceTime24 = this.parseTimeSlotTo24h(this.rescheduleTime);
    if (!serviceTime24) {
      this.rescheduleError = 'Invalid time format.';
      return;
    }

    // If unchanged, no need to save
    if (serviceDateStr === this.nextBooking.service_date && serviceTime24 === this.nextBooking.service_time) {
      this.rescheduleError = 'Please choose a different date or time.';
      return;
    }

    this.rescheduleLoading.set(true);
    this.rescheduleError = null;

    const payload: any = {
      guid: this.nextBooking.guid,
      service_date: serviceDateStr,
      service_time: serviceTime24,
      service_location: this.nextBooking.service_location ?? '',
      longitude: this.nextBooking.longitude ?? 0,
      latitude: this.nextBooking.latitude ?? 0,
      total_amount: this.nextBooking.total_amount ?? 0,
    };

    try {
      const result: any = await firstValueFrom(this._bookingApi.updateBooking(payload));
      const success = result?.data?.updateBooking?._success;
      const code = result?.data?.updateBooking?.code;
      const message: string = result?.data?.updateBooking?.message ?? '';

      if (!success) {
        // Handle known conflict/unavailable codes
        if (code === 409 || code === 403 || code === 400 || /slot|unavailable|conflict|forbidden|not eligible|past/i.test(message)) {
          this.rescheduleError = message || 'Unable to reschedule to the selected slot.';
          if (code === 409) this.rescheduleError = message.includes('already booked') ? message : 'The selected time slot is already booked. Please choose another time.';
          if (code === 403) this.rescheduleError = 'You are not allowed to modify this booking.';
          return;
        }
        throw new Error(message || 'Failed to reschedule.');
      }

      this.rescheduleSuccess = 'Booking rescheduled successfully.';
      this.messageService.add({ severity: 'success', summary: 'Rescheduled', detail: `Your booking is now on ${serviceDateStr} at ${this.rescheduleTime}.` });
      this.showRescheduleDialog = false;
      // Refresh dashboard
      this.loadDashboard();
    } catch (err: any) {
      console.error('Reschedule failed', err);
      const msg = err?.message ?? err?.error?.message ?? 'Failed to reschedule. Please try again.';
      if (/slot|unavailable|conflict|past/i.test(msg)) {
        this.rescheduleError = msg;
      } else if (/forbidden|not allowed/i.test(msg)) {
        this.rescheduleError = 'You are not allowed to reschedule this booking.';
      } else {
        this.rescheduleError = msg;
      }
      this.messageService.add({ severity: 'error', summary: 'Reschedule failed', detail: this.rescheduleError ?? 'Reschedule failed' });
    } finally {
      this.rescheduleLoading.set(false);
    }
  }

  get isSelectedSlotUnavailable(): boolean {
    if (!this.rescheduleTime) return false;
    const slot = this.timeSlots.find((s) => s.time === this.rescheduleTime);
    return !!slot && !slot.available;
  }

  retry(): void {
    this.loadDashboard();
  }
}
