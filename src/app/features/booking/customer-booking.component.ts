import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import {
  Services,
  Vehicle_Types,
  BookingDtoInput,
  BookingServicesDtoInput,
  VehicleDtoInput
} from '../../graphql/graphql';

interface ServicePackage {
  service: Services;
  tier: 'entry' | 'performance' | 'safety';
  features: string[];
  metrics: { label: string; value: string; percent: number }[];
}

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
export class CustomerBookingComponent {
  Math = Math;
  currentStep = signal<number>(1);
  selectedServiceIndex = signal<number | null>(null);
  selectedVehicleTypeIndex = signal<number | null>(null);
  selectedDate = signal<Date | null>(null);
  selectedTimeSlot = signal<string | null>(null);
  vehicleMake = '';
  vehicleModel = '';
  vehicleYear: number | null = null;
  bookingNotes = '';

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

  readonly servicePackages: ServicePackage[] = [
    {
      service: {
        __typename: 'services',
        guid: 'svc-001',
        name: 'Carbon Tint Series',
        description: 'Traditional heat-rejection with a sleek matte finish.',
        base_price: 2500,
        estimated_duration: 150,
        _active: true,
        _deleted: false,
        booking_services: [],
        created_at: null,
        updated_at: null,
        category: null,
        category_id: null,
        service_type: null,
        service_type_id: null
      },
      tier: 'entry',
      features: ['99% UV Protection', 'No Signal Interference', 'Color Stable'],
      metrics: [
        { label: 'Heat Rejection', value: '75%', percent: 75 },
        { label: 'UV Protection', value: '99%', percent: 99 },
        { label: 'Durability Grade', value: '5 Year', percent: 50 },
        { label: 'Glare Reduction', value: '70%', percent: 70 }
      ]
    },
    {
      service: {
        __typename: 'services',
        guid: 'svc-002',
        name: 'Ceramic Pro Series',
        description: 'Maximum IR rejection and ultra-clarity for ultimate comfort.',
        base_price: 4500,
        estimated_duration: 210,
        _active: true,
        _deleted: false,
        booking_services: [],
        created_at: null,
        updated_at: null,
        category: null,
        category_id: null,
        service_type: null,
        service_type_id: null
      },
      tier: 'performance',
      features: ['95% Heat Rejection', 'Lifetime Durability', 'Enhanced Visibility'],
      metrics: [
        { label: 'Heat Rejection', value: '95%', percent: 95 },
        { label: 'UV Protection', value: '99.9%', percent: 100 },
        { label: 'Durability Grade', value: 'Lifetime', percent: 100 },
        { label: 'Glare Reduction', value: '90%', percent: 90 }
      ]
    },
    {
      service: {
        __typename: 'services',
        guid: 'svc-003',
        name: 'Security Film',
        description: 'Reinforced impact protection against intrusion or breakage.',
        base_price: 6000,
        estimated_duration: 280,
        _active: true,
        _deleted: false,
        booking_services: [],
        created_at: null,
        updated_at: null,
        category: null,
        category_id: null,
        service_type: null,
        service_type_id: null
      },
      tier: 'safety',
      features: ['Shatter-Proof Barrier', 'Anti-Theft Grade', 'High Impact Defense'],
      metrics: [
        { label: 'Heat Rejection', value: '80%', percent: 80 },
        { label: 'UV Protection', value: '99%', percent: 99 },
        { label: 'Durability Grade', value: 'Lifetime', percent: 100 },
        { label: 'Glare Reduction', value: '85%', percent: 85 }
      ]
    }
  ];

  readonly vehicleTypes: (Vehicle_Types & { icon: string })[] = [
    {
      __typename: 'vehicle_types',
      guid: 'vt-001',
      type_name: 'Sedan',
      price_multiplier: 1.0,
      booking_services: [],
      vehicles: [],
      created_at: null,
      icon: 'pi pi-car'
    },
    {
      __typename: 'vehicle_types',
      guid: 'vt-002',
      type_name: 'SUV',
      price_multiplier: 1.2,
      booking_services: [],
      vehicles: [],
      created_at: null,
      icon: 'pi pi-truck'
    },
    {
      __typename: 'vehicle_types',
      guid: 'vt-003',
      type_name: 'Truck',
      price_multiplier: 1.3,
      booking_services: [],
      vehicles: [],
      created_at: null,
      icon: 'pi pi-car'
    },
    {
      __typename: 'vehicle_types',
      guid: 'vt-004',
      type_name: 'Sport',
      price_multiplier: 1.5,
      booking_services: [],
      vehicles: [],
      created_at: null,
      icon: 'pi pi-bolt'
    }
  ];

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

  get selectedService(): ServicePackage | null {
    const idx = this.selectedServiceIndex();
    return idx !== null ? this.servicePackages[idx] : null;
  }

  get selectedVehicleType(): (Vehicle_Types & { icon: string }) | null {
    const idx = this.selectedVehicleTypeIndex();
    return idx !== null ? this.vehicleTypes[idx] : null;
  }

  get estimatedTotal(): number {
    const service = this.selectedService;
    const vehicleType = this.selectedVehicleType;
    if (!service) return 0;
    const multiplier = vehicleType?.price_multiplier ?? 1;
    return service.service.base_price * Number(multiplier);
  }

  get formattedTotal(): string {
    return '₱' + this.estimatedTotal.toLocaleString('en-PH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  get selectedServiceName(): string {
    return this.selectedService?.service.name ?? '—';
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

  selectService(index: number): void {
    this.selectedServiceIndex.set(index);
  }

  selectVehicleType(index: number): void {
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
    // Future: wire up GraphQL mutation
    this.currentStep.set(4);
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
}
