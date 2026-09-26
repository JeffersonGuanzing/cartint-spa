import { Injectable } from '@angular/core';

export interface PendingBooking {
  serviceId: string | null;
  vehicleTypeId: string | null;
  selectedVehicleGuid?: string | null;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: number | null;
  bookingNotes?: string;
  serviceLocation?: string;
  service_location?: string;
  selectedDate: string | null; // YYYY-MM-DD
  selectedTimeSlot: string | null;
  totalAmount?: number;
  estimatedTotal?: number;
  idempotencyKey?: string;
  currentStep?: number;
  createdAt?: number;
}

@Injectable({ providedIn: 'root' })
export class BookingStateService {
  private readonly PENDING_KEY = 'pendingBooking';
  private readonly RETURN_URL_KEY = 'bookingReturnUrl';
  private readonly PENDING_TTL_MS = 24 * 60 * 60 * 1000; // 24h

  private readonly SAFE_RETURN_PATTERNS: RegExp[] = [
    /^\/book(\?.*)?$/,
    /^\/customer(\/.*)?$/,
    /^\/public(\/.*)?$/,
  ];

  private isSafeReturnUrl(url: string | null | undefined): boolean {
    if (!url) return false;
    if (/^https?:\/\//i.test(url) || url.startsWith('//')) return false;
    if (!url.startsWith('/')) return false;
    if (url.includes('://') || url.includes('\\')) return false;
    // Allow only booking and customer routes explicitly
    return (
      this.SAFE_RETURN_PATTERNS.some((p) => p.test(url)) ||
      url === '/book' ||
      url.startsWith('/book?resume=true') ||
      url.startsWith('/customer')
    );
  }

  getSafeReturnUrl(url: string | null | undefined): string | null {
    if (!url) return null;
    if (this.isSafeReturnUrl(url)) return url;
    console.warn('Blocked unsafe booking return URL', url);
    return null;
  }

  setReturnUrl(url: string): void {
    if (!this.isSafeReturnUrl(url)) {
      console.warn('Blocked unsafe booking return URL', url);
      return;
    }
    try {
      sessionStorage.setItem(this.RETURN_URL_KEY, url);
    } catch {}
  }

  getReturnUrl(): string | null {
    try {
      const v = sessionStorage.getItem(this.RETURN_URL_KEY);
      if (v && this.isSafeReturnUrl(v)) return v;
      if (v) sessionStorage.removeItem(this.RETURN_URL_KEY);
      return null;
    } catch {
      return null;
    }
  }

  clearReturnUrl(): void {
    try {
      sessionStorage.removeItem(this.RETURN_URL_KEY);
    } catch {}
  }

  savePending(pending: PendingBooking): void {
    try {
      const toSave = {
        ...pending,
        createdAt: pending.createdAt ?? Date.now(),
      };
      sessionStorage.setItem(this.PENDING_KEY, JSON.stringify(toSave));
      // Also keep in localStorage as fallback for tab recovery if needed
      try {
        localStorage.setItem(this.PENDING_KEY, JSON.stringify(toSave));
      } catch {}
    } catch {}
  }

  loadPending(): PendingBooking | null {
    try {
      const raw =
        sessionStorage.getItem(this.PENDING_KEY) ??
        localStorage.getItem(this.PENDING_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PendingBooking;
      // Ensure minimal shape
      return parsed;
    } catch {
      return null;
    }
  }

  hasPending(): boolean {
    const pending = this.loadPending();
    if (!pending) return false;
    const result = this.validatePending(pending);
    return result.valid;
  }

  clearPending(): void {
    try {
      sessionStorage.removeItem(this.PENDING_KEY);
    } catch {}
    try {
      localStorage.removeItem(this.PENDING_KEY);
    } catch {}
  }

  validatePending(
    pending: PendingBooking | null,
  ): { valid: boolean; reason?: string } {
    if (!pending) return { valid: false, reason: 'no pending' };
    // Check TTL
    if (pending.createdAt) {
      const age = Date.now() - pending.createdAt;
      if (age > this.PENDING_TTL_MS) {
        return { valid: false, reason: 'expired' };
      }
    }
    // Check selectedDate not in past
    if (pending.selectedDate) {
      const parts = pending.selectedDate.split('-').map(Number);
      if (parts.length === 3) {
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        d.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (d < today) {
          return { valid: false, reason: 'date in past' };
        }
      }
    }
    // At least serviceId should exist for a meaningful pending booking
    // If no serviceId and no date/time, consider invalid
    if (!pending.serviceId && !pending.selectedDate && !pending.selectedTimeSlot) {
      return { valid: false, reason: 'empty' };
    }
    return { valid: true };
  }

  migrateIfNeeded(): PendingBooking | null {
    try {
      const raw =
        sessionStorage.getItem(this.PENDING_KEY) ??
        localStorage.getItem(this.PENDING_KEY);
      if (!raw) return null;
      const parsed: any = JSON.parse(raw);

      // If already new shape (has serviceId defined, even null is ok but has created structure), no migration needed
      // Detect legacy shape by presence of snake_case keys
      const hasLegacyKeys =
        parsed.service_id !== undefined ||
        parsed.vehicle_type_id !== undefined ||
        parsed.serviceId === undefined && (parsed.service_date !== undefined || parsed.selected_date !== undefined);

      if (!hasLegacyKeys) {
        // Check if pending is legacy but already migrated (has serviceId)
        if (parsed.serviceId !== undefined || parsed.vehicleTypeId !== undefined) {
          return null;
        }
        // Unknown shape but if it has createdAt and serviceId missing, treat as no migration
        return null;
      }

      // Migrate legacy shape
      const migrated: PendingBooking = {
        serviceId: parsed.serviceId ?? parsed.service_id ?? parsed.serviceID ?? null,
        vehicleTypeId: parsed.vehicleTypeId ?? parsed.vehicle_type_id ?? null,
        selectedVehicleGuid: parsed.selectedVehicleGuid ?? parsed.selected_vehicle_guid ?? null,
        vehicleMake: parsed.vehicleMake ?? parsed.vehicle_make ?? '',
        vehicleModel: parsed.vehicleModel ?? parsed.vehicle_model ?? '',
        vehicleYear: parsed.vehicleYear ?? parsed.vehicle_year ?? null,
        bookingNotes: parsed.bookingNotes ?? parsed.booking_notes ?? parsed.notes ?? '',
        serviceLocation: parsed.serviceLocation ?? parsed.service_location ?? parsed.serviceLocation ?? '',
        service_location: parsed.service_location ?? parsed.serviceLocation ?? '',
        selectedDate: parsed.selectedDate ?? parsed.selected_date ?? parsed.service_date ?? null,
        selectedTimeSlot: parsed.selectedTimeSlot ?? parsed.selected_time_slot ?? parsed.service_time ?? null,
        totalAmount: parsed.totalAmount ?? parsed.total_amount ?? parsed.estimatedTotal ?? 0,
        estimatedTotal: parsed.estimatedTotal ?? parsed.estimated_total ?? parsed.totalAmount ?? 0,
        idempotencyKey: parsed.idempotencyKey ?? parsed.idempotency_key ?? parsed.guid ?? undefined,
        currentStep: parsed.currentStep ?? parsed.current_step ?? 1,
        createdAt: parsed.createdAt ?? parsed.created_at ?? Date.now(),
      };

      // Save migrated shape
      this.savePending(migrated);
      return migrated;
    } catch {
      return null;
    }
  }
}
