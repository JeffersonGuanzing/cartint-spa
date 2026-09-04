import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerApi } from '../../admin/customers/customer.api';
import { v4 as uuidv4 } from 'uuid';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
import { BookingApi } from '../../booking/booking.api';
import { BookingStateService } from '../../booking/booking-state.service';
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
    ToastModule,
  ],
  templateUrl: './customer-register.component.html',
  styleUrl: './customer-register.component.scss',
  providers: [MessageService],
})
export class CustomerRegisterComponent implements OnInit {
  registerForm: FormGroup;
  isLoading = false;

  private returnUrl: string | null = null;

  constructor(
    private fb: FormBuilder,
    private _customerApi: CustomerApi,
    private messageService: MessageService,
    private router: Router,
    private route: ActivatedRoute,
    private _authService: KeycloakAuthService,
    private _bookingApi: BookingApi,
    private _bookingState: BookingStateService,
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    // Safe return URL from query param or from booking state
    const qReturn = this.route.snapshot.queryParamMap.get('returnUrl');
    this.returnUrl = this._bookingState.getSafeReturnUrl(qReturn) ?? this._bookingState.getReturnUrl();
    // If still no return but pending exists, default to booking resume
    if (!this.returnUrl && this._bookingState.hasPending()) {
      this.returnUrl = '/book?resume=true';
    }
    if (this._authService.hasRole('customer')) {
      if (this.returnUrl) {
        this.router.navigateByUrl(this.returnUrl);
      } else {
        this.router.navigate(['/customer']);
      }
    }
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
      phone: formValue.phone,
    };

    this._customerApi.addCustomer(payload).subscribe({
      next: (res: any) => {
        const code = res?.data?.createCustomers?.code;

        if (code === 409) {
          this.isLoading = false;
          this.messageService.add({
            severity: 'warn',
            summary: 'Email Already Exists',
            detail: 'A customer with this email already exists.',
          });
          return;
        }

        // Do NOT create booking here before authentication.
        // Preserve pending booking; require explicit confirmation after login.
        const hasPending = this._bookingState.hasPending();
        this.finalizeRegistration(hasPending);
      },
      error: (_err: unknown) => {
        this.isLoading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to register.',
        });
      },
    });
  }

  finalizeRegistration(hasPendingBooking: boolean) {
    this.isLoading = false;
    // Do NOT clear pending booking - it must survive to be confirmed after auth
    const safeReturn = this._bookingState.getSafeReturnUrl(this.returnUrl) ?? (hasPendingBooking ? '/book?resume=true' : null);
    if (hasPendingBooking && safeReturn) {
      this._bookingState.setReturnUrl(safeReturn);
      this._authService.setAuthReturnUrl(safeReturn);
      this.messageService.add({
        severity: 'success',
        summary: 'Registration complete',
        detail: 'Please sign in to confirm your booking. Your selections have been saved.',
      });
      setTimeout(() => {
        // Direct user to booking flow with resume=true; auth guard will prompt login there
        this.router.navigateByUrl(safeReturn);
      }, 1500);
      return;
    }

    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Registration complete!',
    });
    setTimeout(() => this.router.navigate(['/public']), 1500);
  }

  login() {
    const safeReturn = this._bookingState.getSafeReturnUrl(this.returnUrl) ?? (this._bookingState.hasPending() ? '/book?resume=true' : '/public');
    if (this._bookingState.hasPending()) {
      this._bookingState.setReturnUrl('/book?resume=true');
      this._authService.loginWithReturnUrl('/book?resume=true');
    } else if (safeReturn) {
      this._authService.loginWithReturnUrl(safeReturn);
    } else {
      this._authService.login();
    }
  }
}
