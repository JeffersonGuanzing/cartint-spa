import { Observable } from 'rxjs';
import { ValidatorFn } from '@angular/forms';

export type ModalMode = 'create' | 'update' | 'read';

export type FieldType =
    | 'text'
    | 'number'
    | 'textarea'
    | 'dropdown'
    | 'switch'
    | 'currency'
    | 'date'

export interface ModalField {
    key: string;                    // matches your form control name & data key
    label: string;
    type: FieldType;
    placeholder?: string;
    validators?: ValidatorFn[];
    options?: { label: string; value: any }[];  // for dropdowns
    colClass?: string;              // PrimeFlex col class, default 'col-12'
    currencyCode?: string;          // for type='currency', default 'USD'
}

export interface CrudModalConfig<T = any> {
    mode: ModalMode;
    title: string;
    fields: ModalField[];

    /**
     * For 'update' and 'read': provide a loader that returns the existing record.
     * The modal will patch the form with the emitted value.
     */
    loader?: () => Observable<T>;

    /**
     * For 'create' and 'update': called on submit with the raw form value.
     * Return an Observable — the modal handles loading/error states.
     */
    submitFn?: (formValue: T) => Observable<any>;

    /** Called after a successful submit, before the modal closes. */
    onSuccess?: (result: any) => void;

    /** Width of the dialog, default '600px' */
    width?: string;
}