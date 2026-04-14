import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss'
})
export class StatusBadgeComponent {
  @Input() status: string = '';

  getSeverity(status: string): "success" | "info" | "warn" | "danger" | "secondary" | "contrast" | undefined {
    const s = status?.toLowerCase();
    if (s?.includes('pending')) return 'warn';
    if (s?.includes('confirmed') || s?.includes('booked')) return 'info';
    if (s?.includes('progress')) return 'secondary';
    if (s?.includes('completed') || s?.includes('done') || s?.includes('success')) return 'success';
    if (s?.includes('cancelled') || s?.includes('rejected') || s?.includes('failed')) return 'danger';
    return 'secondary';
  }
}
