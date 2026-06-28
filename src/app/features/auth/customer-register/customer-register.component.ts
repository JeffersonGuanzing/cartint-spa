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
    private _authService: KeycloakAuthService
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
        this.isLoading = false;
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Registration complete!' });
        setTimeout(() => this.router.navigate(['/public']), 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to register.' });
      }
    });
  }

  login() {
    this._authService.login();
  }
}
