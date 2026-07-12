import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { Router, RouterModule } from '@angular/router';
import { CustomerApi } from '../../admin/customers/customer.api';
import { v4 as uuidv4 } from 'uuid';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
import { BookingApi } from '../../booking/booking.api';
@Component({
  selector: 'app-customer-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    DividerModule,
    RouterModule,
    ToastModule
  ],
  templateUrl: './customer-register.component.html',
  styleUrl: './customer-register.component.scss',
  providers: [MessageService]
})
export class CustomerRegisterComponent {
  registerForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private _customerApi: CustomerApi,
    private messageService: MessageService,
    private router: Router,
    private _authService: KeycloakAuthService,
    private _bookingApi: BookingApi
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const formValue = this.registerForm.value;

    const payload = {
      guid: uuidv4(),
      first_name: formValue.firstName,
      last_name: formValue.lastName,
      email: formValue.email,
      phone: formValue.phone
      // Note: password is not sent to the backend as per current schema, 
      // but we collect it in the form to match the design requirements.
    };

    this._customerApi.addCustomer(payload).subscribe({
      next: (res) => {
        const pendingBookingStr = sessionStorage.getItem('pendingBooking');
        if (pendingBookingStr) {
          try {
            const pendingBooking = JSON.parse(pendingBookingStr);
            pendingBooking.bookingInput.customer_id = payload.guid;
            
            this._bookingApi.createBooking(pendingBooking.bookingInput).subscribe({
              next: (bookingRes: any) => {
                if (bookingRes.data?.createBooking?._success) {
                  const bookingId = bookingRes.data.createBooking.data?.guid;
                  if (bookingId && pendingBooking.serviceId && pendingBooking.vehicleTypeId) {
                    const bookingServiceInput = {
                      guid: uuidv4(),
                      booking_id: bookingId,
                      service_id: pendingBooking.serviceId,
                      vehicle_type_id: pendingBooking.vehicleTypeId,
                      unit_price: pendingBooking.estimatedTotal,
                      subtotal: pendingBooking.estimatedTotal,
                      quantity: 1
                    };
                    this._bookingApi.createBookingServices(bookingServiceInput).subscribe({
                      next: () => this.finalizeRegistration(true),
                      error: () => this.finalizeRegistration(true)
                    });
                  } else {
                    this.finalizeRegistration(true);
                  }
                } else {
                  this.finalizeRegistration(false);
                }
              },
              error: () => this.finalizeRegistration(false)
            });
          } catch (e) {
            this.finalizeRegistration(false);
          }
        } else {
          this.finalizeRegistration(false);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to register.' });
      }
    });
  }

  finalizeRegistration(withBooking: boolean) {
    this.isLoading = false;
    sessionStorage.removeItem('pendingBooking');
    const msg = withBooking ? 'Registration and Booking complete!' : 'Registration complete!';
    this.messageService.add({ severity: 'success', summary: 'Success', detail: msg });
    setTimeout(() => this.router.navigate(['/public']), 2000);
  }

  login() {
    this._authService.login();
  }
}
