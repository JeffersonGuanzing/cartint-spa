import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextarea } from 'primeng/inputtextarea';
import { BookingDtoInput } from '../../../graphql/graphql';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    CalendarModule,
    DropdownModule,
    InputNumberModule,
    InputTextModule,
    InputTextarea
  ],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss'
})
export class BookingFormComponent implements OnInit {
  @Input() booking?: BookingDtoInput;
  @Input() customers: any[] = [];
  @Input() employees: any[] = [];
  @Input() statuses: any[] = [];
  @Input() paymentStatuses: any[] = [];
  @Input() loading: boolean = false;

  @Output() formSubmit = new EventEmitter<BookingDtoInput>();
  @Output() formCancel = new EventEmitter<void>();

  bookingForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    if (this.booking) {
      this.bookingForm.patchValue(this.booking);
    }
  }

  private initForm(): void {
    this.bookingForm = this.fb.group({
      customer_id: [null, Validators.required],
      employee_id: [null],
      service_date: [null, Validators.required],
      service_time: [null, Validators.required],
      service_location: ['', Validators.required],
      status_id: [null],
      payment_status_id: [null],
      deposit_amount: [0],
      total_amount: [0],
      notes: ['']
    });
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      this.formSubmit.emit(this.bookingForm.value);
    } else {
      Object.keys(this.bookingForm.controls).forEach(key => {
        const control = this.bookingForm.get(key);
        control?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.formCancel.emit();
  }
}
