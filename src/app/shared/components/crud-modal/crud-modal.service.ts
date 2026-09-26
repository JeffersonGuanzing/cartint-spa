import { Injectable } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CrudModalComponent } from './crud-modal.component';
import { CrudModalConfig } from './crud-modal.model';
import { DatePickerModule } from 'primeng/datepicker';

@Injectable({ providedIn: 'root' })
export class CrudModalService {
  constructor(private dialogService: DialogService) {}

  open(config: CrudModalConfig): DynamicDialogRef {
    return this.dialogService.open(CrudModalComponent, {
      header: config.title,
      width: config.width ?? '600px',
      contentStyle: { overflow: 'auto' },
      data: config,
      modal: true,
    });
  }
}
