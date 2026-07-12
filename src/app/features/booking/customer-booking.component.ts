import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import {
  Services,
  Vehicle_Types
} from '../../graphql/graphql';
import { ServicesApi } from '../admin/services/services.api';
import { VehicleApi } from '../admin/vehicles/vehicle.api';
import { BookingApi } from './booking.api';
import { v4 as uuidv4 } from 'uuid';

interface TimeSlot {
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
  available: boolean;
}

@Component({
  selector: 'app-customer-booking',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    InputTextModule,
    DropdownModule
  ],
  templateUrl: './customer-booking.component.html',
  styleUrl: './customer-booking.component.scss'
})
export class CustomerBookingComponent implements OnInit {

  isSubmitting = signal<boolean>(false);

  constructor(
    private _servicesApi: ServicesApi,
    private _vehicleTypes: VehicleApi,
    private _bookingApi: BookingApi,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getServices();
    this.getVehicleTypes();
  }

  Math = Math;
  currentStep = signal<number>(1);

  // Form Controls
  selectedServiceIndex = signal<string | null>(null);
  selectedVehicleTypeIndex = signal<string | null>(null);
  selectedDate = signal<Date | null>(null);
  selectedTimeSlot = signal<string | null>(null);
  vehicleMake = '';
  vehicleModel = '';
  vehicleYear: number | null = null;
  bookingNotes = '';
  services: Services[] = [];
  vehicleTypes1: Vehicle_Types[] = [];

  currentMonth = signal<Date>(new Date());

  readonly steps = [
    { label: 'Service', icon: 'pi pi-list' },
    { label: 'Vehicle', icon: 'pi pi-car' },
    { label: 'Schedule', icon: 'pi pi-calendar' },
    { label: 'Confirm', icon: 'pi pi-check' }
  ];

  readonly yearOptions: { label: string; value: number }[] = Array.from(
    { length: 30 },
    (_, i) => {
      const y = new Date().getFullYear() + 1 - i;
      return { label: String(y), value: y };
    }
  );

  readonly timeSlots: TimeSlot[] = [
    { time: '08:00 AM', period: 'morning', available: true },
    { time: '09:30 AM', period: 'morning', available: true },
    { time: '11:00 AM', period: 'morning', available: false },
    { time: '01:00 PM', period: 'afternoon', available: true },
    { time: '02:30 PM', period: 'afternoon', available: true },
    { time: '04:00 PM', period: 'afternoon', available: true },
    { time: '05:30 PM', period: 'evening', available: true },
    { time: '07:00 PM', period: 'evening', available: false },
    { time: '08:30 PM', period: 'evening', available: true }
  ];

  get selectedService(): Services | null {
    const guid = this.selectedServiceIndex();
    return guid !== null ? this.services.find(s => s.guid === guid) ?? null : null;
  }

  get selectedVehicleType(): Vehicle_Types | null {
    const guid = this.selectedVehicleTypeIndex();
    return guid !== null ? this.vehicleTypes1.find(s => s.guid === guid) ?? null : null;
  }

  get estimatedTotal(): number {
    const service = this.selectedService;
    const vehicleType = this.selectedVehicleType;
    if (!service) return 0;
    const multiplier = vehicleType?.price_multiplier ?? 1;
    return service.base_price * Number(multiplier);
  }

  get formattedTotal(): string {
    return '₱' + this.estimatedTotal.toLocaleString('en-PH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  get selectedServiceName(): string {
    return this.selectedService?.name ?? '—';
  }

  get selectedVehicleLabel(): string {
    const vt = this.selectedVehicleType;
    if (!vt) return '—';
    const year = this.vehicleYear ?? '';
    const make = this.vehicleMake || '';
    const model = this.vehicleModel || '';
    const parts = [year, make, model].filter(Boolean);
    return parts.length > 0 ? parts.join(' ') : vt.type_name;
  }

  get selectedDateTimeLabel(): string {
    const d = this.selectedDate();
    const t = this.selectedTimeSlot();
    if (!d) return '—';
    const dateStr = d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    return t ? `${dateStr} • ${t}` : dateStr;
  }

  get canProceed(): boolean {
    switch (this.currentStep()) {
      case 1:
        return this.selectedServiceIndex() !== null;
      case 2:
        return this.selectedVehicleTypeIndex() !== null;
      case 3:
        return this.selectedDate() !== null && this.selectedTimeSlot() !== null;
      default:
        return true;
    }
  }

  // Calendar helpers
  get calendarTitle(): string {
    const d = this.currentMonth();
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  get calendarWeekdays(): string[] {
    return ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  }

  get calendarDays(): { day: number; currentMonth: boolean; isToday: boolean; isPast: boolean; isWeekend: boolean; date: Date }[] {
    const current = this.currentMonth();
    const year = current.getFullYear();
    const month = current.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Monday-based: getDay() returns 0=Sun, we want 0=Mon
    let startDow = firstDay.getDay() - 1;
    if (startDow < 0) startDow = 6;

    const days: { day: number; currentMonth: boolean; isToday: boolean; isPast: boolean; isWeekend: boolean; date: Date }[] = [];

    // Previous month padding
    const prevLastDay = new Date(year, month, 0).getDate();
    for (let i = startDow - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevLastDay - i);
      days.push({
        day: prevLastDay - i,
        currentMonth: false,
        isToday: false,
        isPast: d < today,
        isWeekend: d.getDay() === 0 || d.getDay() === 6,
        date: d
      });
    }

    // Current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const d = new Date(year, month, i);
      days.push({
        day: i,
        currentMonth: true,
        isToday: d.getTime() === today.getTime(),
        isPast: d < today,
        isWeekend: d.getDay() === 0 || d.getDay() === 6,
        date: d
      });
    }

    // Next month padding
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      days.push({
        day: i,
        currentMonth: false,
        isToday: false,
        isPast: false,
        isWeekend: d.getDay() === 0 || d.getDay() === 6,
        date: d
      });
    }

    return days;
  }

  isDaySelected(date: Date): boolean {
    const sel = this.selectedDate();
    if (!sel) return false;
    return sel.getFullYear() === date.getFullYear() &&
      sel.getMonth() === date.getMonth() &&
      sel.getDate() === date.getDate();
  }

  selectDay(day: { day: number; currentMonth: boolean; isPast: boolean; date: Date }): void {
    if (day.isPast || !day.currentMonth) return;
    this.selectedDate.set(day.date);
  }

  prevMonth(): void {
    const c = this.currentMonth();
    this.currentMonth.set(new Date(c.getFullYear(), c.getMonth() - 1, 1));
  }

  nextMonth(): void {
    const c = this.currentMonth();
    this.currentMonth.set(new Date(c.getFullYear(), c.getMonth() + 1, 1));
  }

  selectService(index: string): void {
    this.selectedServiceIndex.set(index);
  }

  selectVehicleType(index: string): void {
    this.selectedVehicleTypeIndex.set(index);
  }

  selectTime(slot: TimeSlot): void {
    if (!slot.available) return;
    this.selectedTimeSlot.set(slot.time);
  }

  nextStep(): void {
    if (this.canProceed && this.currentStep() < 4) {
      this.currentStep.set(this.currentStep() + 1);
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.set(this.currentStep() - 1);
    }
  }

  goToStep(step: number): void {
    if (step < this.currentStep()) {
      this.currentStep.set(step);
    }
  }

  confirmBooking(): void {
    const selDate = this.selectedDate();
    const serviceDateStr = selDate
      ? `${selDate.getFullYear()}-${String(selDate.getMonth() + 1).padStart(2, '0')}-${String(selDate.getDate()).padStart(2, '0')}`
      : null;
    const timeSlot = this.selectedTimeSlot();

    const notesStr = [
      `Vehicle: ${this.vehicleYear || ''} ${this.vehicleMake} ${this.vehicleModel}`.trim(),
      this.bookingNotes ? `Notes: ${this.bookingNotes}` : ''
    ].filter(Boolean).join(' | ');

    const bookingInput = {
      guid: uuidv4(),
      notes: notesStr,
      longitude: 0,
      latitude: 0,
      service_date: serviceDateStr,
      service_time: this.parseTimeSlotTo24h(timeSlot),
      total_amount: this.estimatedTotal
    };

    const pendingBooking = {
      bookingInput,
      serviceId: this.selectedServiceIndex(),
      vehicleTypeId: this.selectedVehicleTypeIndex(),
      estimatedTotal: this.estimatedTotal
    };

    sessionStorage.setItem('pendingBooking', JSON.stringify(pendingBooking));
    this.router.navigate(['/register']);
  }

  get morningSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => s.period === 'morning');
  }

  get afternoonSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => s.period === 'afternoon');
  }

  get eveningSlots(): TimeSlot[] {
    return this.timeSlots.filter(s => s.period === 'evening');
  }

  formatDuration(minutes: number): string {
    const hours = minutes / 60;
    return `Est. ${hours.toFixed(1)} Hours`;
  }

  getServices() {
    this._servicesApi.getAllServices(
    ).subscribe((res: any) => {
      this.services = res;
    });
  }

  getVehicleTypes() {
    this._vehicleTypes.getAllVehicleType(
    ).subscribe((res: any) => {
      this.vehicleTypes1 = res;
    });
  }

  /**
   * Converts a 12-hour time string like "08:00 AM" or "01:30 PM"
   * into a 24-hour LocalTime string like "08:00:00" or "13:30:00"
   * required by the server's LocalTime type.
   */
  parseTimeSlotTo24h(timeStr: string | null): string | null {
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
}
