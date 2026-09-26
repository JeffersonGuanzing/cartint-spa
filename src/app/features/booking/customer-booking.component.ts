import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Services, Vehicle_Types, Vehicles } from '../../graphql/graphql';
import { ServicesApi } from '../admin/services/services.api';
import { VehicleApi } from '../admin/vehicles/vehicle.api';
import { BookingApi } from './booking.api';
import { v4 as uuidv4 } from 'uuid';
import { KeycloakAuthService } from '../../core/auth/keycloak-auth.service';
import { BookingStateService } from './booking-state.service';
import { firstValueFrom } from 'rxjs';
import { CardModule } from 'primeng/card';

interface TimeSlot {
  time: string;
  period: 'morning' | 'afternoon';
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
    DropdownModule,
    CardModule,
    DialogModule,
    ToastModule,
  ],
  templateUrl: './customer-booking.component.html',
  styleUrl: './customer-booking.component.scss',
  providers: [MessageService],
})
export class CustomerBookingComponent implements OnInit {
  isSubmitting = signal<boolean>(false);
  isLoggedInCustomer = false;
  customerVehicles: Vehicles[] = [];
  selectedVehicleGuid: string | null = null;
  isAddingVehicle = false;
  isSavingNewVehicle = false;
  newVehicleMake = '';
  newVehicleModel = '';
  newVehicleYear: number | null = null;
  newVehicleColor = '';
  newVehicleLicensePlate = '';
  newVehicleTypeId: string | null = null;

  // Auth dialog and UX state
  showAuthDialog = false;
  slotErrorMessage: string | null = null;
  pendingRestoreBanner = false;
  private idempotencyKey: string = uuidv4();

  constructor(
    private _servicesApi: ServicesApi,
    private _vehicleTypes: VehicleApi,
    private _bookingApi: BookingApi,
    private router: Router,
    private route: ActivatedRoute,
    private _authService: KeycloakAuthService,
    private _bookingState: BookingStateService,
    private messageService: MessageService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.isLoggedInCustomer = await this._authService.isLoggedIn();
    this.getServices();
    this.getVehicleTypes();

    if (this.isLoggedInCustomer) {
      this.getCustomerVehicles();
    }

    // Restore pending booking state (survives refresh and auth redirect)
    this.restorePendingState();

    // Watch auth success to refresh login state when returning from login
    this._authService.authSucess$.subscribe(async (success) => {
      if (success) {
        this.isLoggedInCustomer = await this._authService.isLoggedIn();
        if (this.isLoggedInCustomer) {
          this.getCustomerVehicles();
        }
        // If user returns with resume=true, keep them on confirm step
        const resume = this.route.snapshot.queryParamMap.get('resume');
        if (resume === 'true') {
          this.restorePendingState();
        }
      }
    });
  }

  private restorePendingState(): void {
    // Migrate old shape if needed
    const migrated = this._bookingState.migrateIfNeeded();
    const pending = migrated ?? this._bookingState.loadPending();
    if (!pending) return;

    const resume = this.route.snapshot.queryParamMap.get('resume');
    // Also restore on refresh regardless of query param - spec: Page refresh restores selections
    const shouldRestore = resume === 'true' || !!pending;
    if (!shouldRestore) return;

    // Validate pending not expired
    const validation = this._bookingState.validatePending(pending);
    if (!validation.valid) {
      this._bookingState.clearPending();
      return;
    }

    this.selectedServiceIndex.set(pending.serviceId);
    this.selectedVehicleTypeIndex.set(pending.vehicleTypeId);
    this.selectedVehicleGuid = pending.selectedVehicleGuid ?? null;
    this.vehicleMake = pending.vehicleMake ?? '';
    this.vehicleModel = pending.vehicleModel ?? '';
    this.vehicleYear = pending.vehicleYear ?? null;
    this.bookingNotes = pending.bookingNotes ?? '';
    this.serviceLocation = (pending as any).serviceLocation ?? (pending as any).service_location ?? '';
    if (pending.selectedDate) {
      // Reconstruct Date from YYYY-MM-DD
      const [y, m, d] = pending.selectedDate.split('-').map(Number);
      this.selectedDate.set(new Date(y, m - 1, d));
      // Ensure calendar shows that month
      this.currentMonth.set(new Date(y, m - 1, 1));
    }
    if (pending.selectedTimeSlot) {
      this.selectedTimeSlot.set(pending.selectedTimeSlot);
    }
    this.currentStep.set(pending.currentStep ?? 3);
    this.idempotencyKey = pending.idempotencyKey ?? uuidv4();
    this.pendingRestoreBanner = true;

    // Auto-hide banner after 5s
    setTimeout(() => (this.pendingRestoreBanner = false), 5000);
  }

  private persistPendingState(): void {
    const selDate = this.selectedDate();
    const dateStr = selDate
      ? `${selDate.getFullYear()}-${String(selDate.getMonth() + 1).padStart(2, '0')}-${String(selDate.getDate()).padStart(2, '0')}`
      : null;

    // Only persist if at least service selected (avoid empty pending)
    if (!this.selectedServiceIndex() && !dateStr && !this.selectedTimeSlot()) {
      return;
    }

    const pending = {
      serviceId: this.selectedServiceIndex(),
      vehicleTypeId: this.selectedVehicleTypeIndex(),
      selectedVehicleGuid: this.selectedVehicleGuid,
      vehicleMake: this.vehicleMake,
      vehicleModel: this.vehicleModel,
      vehicleYear: this.vehicleYear,
      bookingNotes: this.bookingNotes,
      serviceLocation: this.serviceLocation,
      service_location: this.serviceLocation,
      selectedDate: dateStr,
      selectedTimeSlot: this.selectedTimeSlot(),
      totalAmount: this.estimatedTotal,
      idempotencyKey: this.idempotencyKey,
      currentStep: this.currentStep(),
      createdAt: this._bookingState.loadPending()?.createdAt ?? Date.now(),
      estimatedTotal: this.estimatedTotal,
    };
    this._bookingState.savePending(pending as any);
    // Also keep return URL safe
    this._bookingState.setReturnUrl('/book?resume=true');
    this._authService.setAuthReturnUrl('/book?resume=true');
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
  serviceLocation = '';
  services: Services[] = [];
  vehicleTypes1: Vehicle_Types[] = [];

  currentMonth = signal<Date>(new Date());

  readonly steps = [
    { label: 'Service', icon: 'pi pi-list' },
    { label: 'Vehicle', icon: 'pi pi-car' },
    { label: 'Schedule', icon: 'pi pi-calendar' },
    { label: 'Confirm', icon: 'pi pi-check' },
  ];

  readonly yearOptions: { label: string; value: number }[] = Array.from(
    { length: 30 },
    (_, i) => {
      const y = new Date().getFullYear() + 1 - i;
      return { label: String(y), value: y };
    },
  );

  readonly timeSlots: TimeSlot[] = [
    { time: '08:00 AM', period: 'morning', available: true },
    { time: '09:30 AM', period: 'morning', available: true },
    { time: '11:00 AM', period: 'morning', available: false },
    { time: '01:00 PM', period: 'afternoon', available: true },
    { time: '02:30 PM', period: 'afternoon', available: true },
  ];

  get selectedService(): Services | null {
    const guid = this.selectedServiceIndex();
    return guid !== null
      ? (this.services.find((s) => s.guid === guid) ?? null)
      : null;
  }

  get selectedVehicleType(): Vehicle_Types | null {
    const guid = this.selectedVehicleTypeIndex();
    return guid !== null
      ? (this.vehicleTypes1.find((s) => s.guid === guid) ?? null)
      : null;
  }

  get estimatedTotal(): number {
    const service = this.selectedService;
    const vehicleType = this.selectedVehicleType;
    if (!service) return 0;
    const multiplier = vehicleType?.price_multiplier ?? 1;
    return service.base_price * Number(multiplier);
  }

  get formattedTotal(): string {
    return (
      '₱' +
      this.estimatedTotal.toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  get selectedServiceName(): string {
    return this.selectedService?.name ?? '—';
  }

  get vehicleTypeOptions(): { label: string; value: string }[] {
    return (this.vehicleTypes1 || []).map((vehicleType) => ({
      label: vehicleType.type_name,
      value: vehicleType.guid,
    }));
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
      year: 'numeric',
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

  get calendarDays(): {
    day: number;
    currentMonth: boolean;
    isToday: boolean;
    isPast: boolean;
    isWeekend: boolean;
    date: Date;
  }[] {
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

    const days: {
      day: number;
      currentMonth: boolean;
      isToday: boolean;
      isPast: boolean;
      isWeekend: boolean;
      date: Date;
    }[] = [];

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
        date: d,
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
        date: d,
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
        date: d,
      });
    }

    return days;
  }

  isDaySelected(date: Date): boolean {
    const sel = this.selectedDate();
    if (!sel) return false;
    return (
      sel.getFullYear() === date.getFullYear() &&
      sel.getMonth() === date.getMonth() &&
      sel.getDate() === date.getDate()
    );
  }

  selectDay(day: {
    day: number;
    currentMonth: boolean;
    isPast: boolean;
    date: Date;
  }): void {
    if (day.isPast || !day.currentMonth) return;
    this.selectedDate.set(day.date);
    this.slotErrorMessage = null;
    this.persistPendingState();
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
    this.persistPendingState();
  }

  selectVehicleType(index: string): void {
    this.selectedVehicleTypeIndex.set(index);
    this.selectedVehicleGuid = null;
    this.persistPendingState();
  }

  selectCustomerVehicle(vehicle: any): void {
    this.selectedVehicleGuid = vehicle.guid;
    this.selectedVehicleTypeIndex.set(vehicle.vehicle_type?.guid ?? null);
    this.persistPendingState();
  }

  toggleAddVehicleForm(): void {
    this.isAddingVehicle = !this.isAddingVehicle;
  }

  cancelAddVehicle(): void {
    this.isAddingVehicle = false;
    this.resetNewVehicleForm();
  }

  async addNewVehicle(): Promise<void> {
    const make = this.newVehicleMake.trim();
    const model = this.newVehicleModel.trim();
    const color = this.newVehicleColor.trim();
    const licensePlate = this.newVehicleLicensePlate.trim();

    if (!make || !model || !color || !licensePlate || !this.newVehicleTypeId) {
      return;
    }

    this.isSavingNewVehicle = true;

    const payload = {
      guid: uuidv4(),
      make,
      model,
      year: this.newVehicleYear ?? undefined,
      color,
      license_plate: licensePlate,
      vehicle_type_id: this.newVehicleTypeId,
    };

    try {
      await firstValueFrom(this._vehicleTypes.addVehicle(payload));
      this.getCustomerVehicles();
      this.selectedVehicleGuid = payload.guid;
      this.selectedVehicleTypeIndex.set(this.newVehicleTypeId);
      this.isAddingVehicle = false;
      this.resetNewVehicleForm();
      this.persistPendingState();
    } catch (error) {
      console.error('Unable to add vehicle', error);
    } finally {
      this.isSavingNewVehicle = false;
    }
  }

  private resetNewVehicleForm(): void {
    this.newVehicleMake = '';
    this.newVehicleModel = '';
    this.newVehicleYear = null;
    this.newVehicleColor = '';
    this.newVehicleLicensePlate = '';
    this.newVehicleTypeId = null;
  }

  selectTime(slot: TimeSlot): void {
    if (!slot.available) return;
    this.selectedTimeSlot.set(slot.time);
    this.slotErrorMessage = null;
    this.persistPendingState();
  }

  nextStep(): void {
    if (this.canProceed && this.currentStep() < 4) {
      this.currentStep.set(this.currentStep() + 1);
      this.persistPendingState();
    }
  }

  prevStep(): void {
    if (this.currentStep() > 1) {
      this.currentStep.set(this.currentStep() - 1);
      this.persistPendingState();
    }
  }

  goToStep(step: number): void {
    if (step < this.currentStep()) {
      this.currentStep.set(step);
      this.persistPendingState();
    }
  }

  // Auth dialog actions
  openAuthDialog(): void {
    this.persistPendingState();
    this.showAuthDialog = true;
  }

  closeAuthDialog(): void {
    this.showAuthDialog = false;
    // Pending remains available for cancelled auth
  }

  goToRegister(): void {
    this.persistPendingState();
    this.showAuthDialog = false;
    this._bookingState.setReturnUrl('/book?resume=true');
    this._authService.setAuthReturnUrl('/book?resume=true');
    this.router.navigate(['/register'], { queryParams: { returnUrl: '/book?resume=true' } });
  }

  goToLogin(): void {
    this.persistPendingState();
    this.showAuthDialog = false;
    this._authService.loginWithReturnUrl('/book?resume=true');
  }

  private validateSlotAvailable(slotTime: string | null, selDate: Date | null): boolean {
    if (!slotTime || !selDate) return false;
    const slot = this.timeSlots.find((s) => s.time === slotTime);
    if (!slot || !slot.available) return false;
    // Check date not in past
    const today = new Date(); today.setHours(0,0,0,0);
    const check = new Date(selDate); check.setHours(0,0,0,0);
    if (check < today) return false;
    return true;
  }

  onServiceLocationChange(): void {
    this.persistPendingState();
  }

  async confirmBooking(): Promise<void> {
    if (this.isSubmitting()) return;

    const selDate = this.selectedDate();
    const serviceDateStr = selDate
      ? `${selDate.getFullYear()}-${String(selDate.getMonth() + 1).padStart(2, '0')}-${String(selDate.getDate()).padStart(2, '0')}`
      : null;
    const timeSlot = this.selectedTimeSlot();
    const serviceLocationTrimmed = this.serviceLocation?.trim() ?? '';

    // Validate service, vehicle, price, date, time slot, service_location before submission
    if (!this.selectedServiceIndex() || !this.selectedVehicleTypeIndex() || !selDate || !timeSlot) {
      this.messageService.add({ severity: 'warn', summary: 'Incomplete booking', detail: 'Please complete all booking steps.' });
      return;
    }

    if (!serviceLocationTrimmed) {
      this.messageService.add({ severity: 'warn', summary: 'Service location required', detail: 'Please enter the service location / address.' });
      return;
    }

    if (!this.validateSlotAvailable(timeSlot, selDate)) {
      this.slotErrorMessage = 'This time slot is no longer available. Please choose another date or time.';
      this.messageService.add({ severity: 'error', summary: 'Slot unavailable', detail: this.slotErrorMessage });
      this.currentStep.set(3);
      this.persistPendingState();
      return;
    }

    // Check authentication - must be required only at confirm
    const isLoggedIn = await this._authService.isLoggedIn();
    if (!isLoggedIn) {
      this.persistPendingState();
      this.showAuthDialog = true;
      return;
    }

    // Prevent duplicate submissions
    this.isSubmitting.set(true);

    const notesStr = [
      `Vehicle: ${this.vehicleYear || ''} ${this.vehicleMake} ${this.vehicleModel}`.trim(),
      this.bookingNotes ? `Notes: ${this.bookingNotes}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    // Do NOT send customer_id - backend derives from authenticated token
    const bookingInput: any = {
      guid: this.idempotencyKey,
      notes: notesStr,
      longitude: 0,
      latitude: 0,
      service_location: serviceLocationTrimmed,
      service_date: serviceDateStr,
      service_time: this.parseTimeSlotTo24h(timeSlot),
      total_amount: this.estimatedTotal,
    };

    try {
      const bookingResult: any = await firstValueFrom(
        this._bookingApi.createBooking(bookingInput),
      );

      // Handle backend validation errors for expired/unavailable slots
      const success = bookingResult?.data?.createBooking?._success;
      const code = bookingResult?.data?.createBooking?.code;
      if (!success) {
        const message: string = bookingResult?.data?.createBooking?.message ?? 'Booking failed';
        // If slot expired or unavailable, return to schedule step
        if (code === 409 || /slot|unavailable|expired|conflict/i.test(message)) {
          this.slotErrorMessage = message || 'Selected time slot is no longer available.';
          this.messageService.add({ severity: 'error', summary: 'Slot unavailable', detail: this.slotErrorMessage });
          this.currentStep.set(3);
          this.isSubmitting.set(false);
          return;
        }
        throw new Error(message);
      }

      const bookingId = bookingResult?.data?.createBooking?.data?.guid ?? this.idempotencyKey;

      if (bookingId) {
        const bookingServiceInput = {
          guid: uuidv4(),
          booking_id: bookingId,
          service_id: this.selectedServiceIndex(),
          vehicle_type_id: this.selectedVehicleTypeIndex(),
          unit_price: this.estimatedTotal,
          subtotal: this.estimatedTotal,
          quantity: 1,
        };

        const svcResult: any = await firstValueFrom(
          this._bookingApi.createBookingServices(bookingServiceInput),
        );
        // If secondary fails but primary succeeded, still consider success
      }

      // Clear pending state after success and navigate to success
      this._bookingState.clearPending();
      this._bookingState.clearReturnUrl();
      this._authService.consumeAuthReturnUrl();
      // Generate fresh key for next booking
      this.idempotencyKey = uuidv4();
      this.currentStep.set(4);
      this.messageService.add({ severity: 'success', summary: 'Booking confirmed', detail: 'Your appointment has been scheduled.' });
      // Optionally auto-redirect to booking history after short delay
      setTimeout(() => this.router.navigate(['/customer/booking-history']), 2000);
    } catch (error: any) {
      console.error('Booking failed', error);
      const errMsg = error?.message ?? 'Failed to create booking. Please try again.';
      // Handle expired slot from network error shape
      if (/slot|unavailable|expired/i.test(errMsg)) {
        this.slotErrorMessage = errMsg;
        this.currentStep.set(3);
      }
      this.messageService.add({ severity: 'error', summary: 'Booking failed', detail: errMsg });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  get morningSlots(): TimeSlot[] {
    return this.timeSlots.filter((s) => s.period === 'morning');
  }

  get afternoonSlots(): TimeSlot[] {
    return this.timeSlots.filter((s) => s.period === 'afternoon');
  }

  formatDuration(minutes: number): string {
    const hours = minutes / 60;
    return `Est. ${hours.toFixed(1)} Hours`;
  }

  getServices() {
    this._servicesApi.getAllServices().subscribe((res: any) => {
      this.services = res;
    });
  }

  getVehicleTypes() {
    this._vehicleTypes.getAllVehicleType().subscribe((res: any) => {
      this.vehicleTypes1 = res;
      // After vehicle types loaded, ensure selectedVehicleType persists correctly and total recomputed
      this.persistPendingState();
    });
  }

  getCustomerVehicles() {
    this._vehicleTypes.getAllVehicle().subscribe((res: any) => {
      const uid = this._authService.getUserId();
      this.customerVehicles = (res || []).filter(
        (vehicle: any) => vehicle.customer_id === uid,
      );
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
