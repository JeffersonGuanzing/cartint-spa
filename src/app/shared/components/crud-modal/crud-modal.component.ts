import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { MessageService } from 'primeng/api';
import { SkeletonModule } from 'primeng/skeleton';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ButtonModule } from 'primeng/button';
import { CrudModalConfig, ModalField } from './crud-modal.model';
import { TextareaModule } from 'primeng/textarea';
import { DatePicker } from 'primeng/datepicker';

@Component({
  selector: 'app-crud-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SkeletonModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    InputSwitchModule,
    ButtonModule,
    TextareaModule,
    DatePicker,
  ],
  templateUrl: './crud-modal.component.html',
})
export class CrudModalComponent implements OnInit {
  form!: FormGroup;
  config!: CrudModalConfig;
  isFetching = false;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    public ref: DynamicDialogRef,
    public dialogConfig: DynamicDialogConfig,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.config = this.dialogConfig.data as CrudModalConfig;

    this.config.fields.forEach((field) => {
      if (field.readonly === undefined) {
        field.readonly = false;
      }
    });

    this.buildForm();

    if (this.config.mode !== 'create' && this.config.loader) {
      this.loadData();
    }

    if (this.config.mode === 'read') {
      this.form.disable();
    }
  }

  private buildForm(): void {
    const controls: Record<string, any> = {};

    this.config.fields.forEach((field: ModalField) => {
      const defaultValue =
        field.type === 'switch' ? false
        : field.type === 'number' || field.type === 'currency' || field.type === 'year' ? null
        : field.type === 'date' || field.type === 'time' ? null
        : '';
      controls[field.key] = [defaultValue, field.validators ?? []];
    });

    this.form = this.fb.group(controls);

    this.config.fields.forEach((field: ModalField) => {
      if (field.readonly) {
        this.form.get(field.key)?.disable();
      }
    });
  }

  private loadData(): void {
    this.isFetching = true;
    this.config.loader!().subscribe({
      next: (data) => {
          const patched = { ...data };
          this.config.fields.forEach((f) => {
            if (f.type === 'year' && typeof patched[f.key] === 'number') {
              patched[f.key] = new Date(patched[f.key], 0, 1);
            }
          });
          this.form.patchValue(patched);
          this.isFetching = false;
        },
      error: () => {
        this.isFetching = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Load Failed',
          detail: 'Could not fetch record data.',
        });
      },
    });
  }

  isInvalid(key: string): boolean {
    const ctrl = this.form.get(key);
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.config.submitFn) return;

    const rawValue = this.form.getRawValue();
    this.config.fields.forEach((field) => {
      if (field.type === 'year' && rawValue[field.key] instanceof Date) {
        rawValue[field.key] = rawValue[field.key].getFullYear();
      }
    });

    this.isSubmitting = true;
    this.config.submitFn(rawValue).subscribe({
      next: (result) => {
        this.isSubmitting = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: `Record ${this.config.mode === 'create' ? 'created' : 'updated'} successfully.`,
        });
        this.config.onSuccess?.(result);
        this.ref.close(result);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err?.message ?? 'Operation failed. Please try again.',
        });
      },
    });
  }

  close(): void {
    this.ref.close(null);
  }

  get isReadOnly(): boolean {
    return this.config.mode === 'read';
  }

  get submitLabel(): string {
    return this.config.mode === 'create' ? 'Create' : 'Save Changes';
  }
}
