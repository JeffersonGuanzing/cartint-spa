import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import {
  ColumnDef,
  ActionDef,
  Breadcrumb,
  RowActionEvent,
} from '../../../shared/components/index';
import { v4 as uuidv4 } from 'uuid';
import { CrudModalService } from '../../../shared/components/crud-modal/crud-modal.service';
import { ReviewsApi } from './reviews.api';
import { CustomerApi } from '../customers/customer.api';
import { Validators } from '@angular/forms';
import { map } from 'rxjs';
import { SortEnumType } from '../../../graphql/graphql';

@Component({
  selector: 'app-reviews-list',
  standalone: true,
  imports: [
    CommonModule,
    PageHeaderComponent,
    DataTableComponent,
    ButtonModule,
  ],
  templateUrl: './reviews-list.component.html',
  styleUrl: './reviews-list.component.scss',
})
export class ReviewsListComponent implements OnInit {
  reviews: any[] = [];
  skip = 0;
  take = 50;
  customers: any[] = [];

  constructor(
    private _reviewsApi: ReviewsApi,
    private _customerApi: CustomerApi,
    private _crudModal: CrudModalService,
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
    this.getReviews();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Reviews' },
  ];

  columns: ColumnDef[] = [
    { field: 'customer_name', header: 'Customer', sortable: true },
    { field: 'rating', header: 'Rating', sortable: true },
    { field: 'comment', header: 'Comment', sortable: true },
    { field: 'booking_id', header: 'Booking ID' },
    { field: 'created_at', header: 'Date', type: 'date', sortable: true },
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info' },
    { label: 'View', icon: 'pi pi-eye', severity: 'secondary' },
  ];

  private getReviewsFields(): any[] {
    return [
      {
        key: 'customer_id',
        label: 'Customer',
        type: 'dropdown' as const,
        validators: [Validators.required],
        colClass: 'col-12 md:col-6',
        options: this.customers.map((customer) => ({
          label: `${customer.first_name} ${customer.last_name}`,
          value: customer.guid,
        })),
      },
      {
        key: 'rating',
        label: 'Rating (1-5)',
        type: 'number' as const,
        validators: [Validators.required, Validators.min(1), Validators.max(5)],
        colClass: 'col-12 md:col-6',
      },
      {
        key: 'comment',
        label: 'Comment',
        type: 'textarea' as const,
        validators: [Validators.required],
        colClass: 'col-12',
      },
      {
        key: 'booking_id',
        label: 'Booking ID (Optional)',
        type: 'text' as const,
        colClass: 'col-12 md:col-6',
      },
    ];
  }

  private loadCustomers(): void {
    this._customerApi.getAllCustomers().subscribe((customers) => {
      this.customers = customers;
    });
  }

  private formatLoadedData(data: any): any {
    const formatted = { ...data };
    if (formatted.created_at) {
      if (typeof formatted.created_at === 'string') {
        formatted.created_at = formatted.created_at.split('T')[0];
      }
    }
    return formatted;
  }

  onAdd(): void {
    // Ensure customers are loaded before opening modal
    if (this.customers.length === 0) {
      this.loadCustomers();
    }
    this._crudModal.open({
      mode: 'create',
      title: 'Add Review',
      fields: this.getReviewsFields(),
      submitFn: (data) => {
        const payload = { ...data, guid: uuidv4() };
        return this._reviewsApi.addReviews(payload);
      },
      onSuccess: () => this.getReviews(),
    });
  }

  onRowAction(event: RowActionEvent): void {
    const { action, data } = event;

    if (action === 'View') {
      this._crudModal.open({
        mode: 'read',
        title: 'Review Details',
        fields: this.getReviewsFields(),
        loader: () =>
          this._reviewsApi
            .getReviewsSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.reviewsSingle),
              ),
            ),
      });
    }

    if (action === 'Edit') {
      this._crudModal.open({
        mode: 'update',
        title: 'Edit Review',
        fields: this.getReviewsFields(),
        loader: () =>
          this._reviewsApi
            .getReviewsSingle({ guid: { eq: data.guid } })
            .pipe(
              map(({ data: res }: any) =>
                this.formatLoadedData(res.reviewsSingle),
              ),
            ),
        submitFn: (formData) => {
          const payload = { ...formData, guid: data.guid };
          return this._reviewsApi.updateReviews(payload);
        },
        onSuccess: () => this.getReviews(),
      });
    }
  }

  getReviews(): void {
    this._reviewsApi
      .getPaginatedReviews(this.skip, this.take, undefined, [
        { created_at: SortEnumType.Desc },
      ])
      .subscribe((res: any) => {
        this.reviews = res.data?.reviewsPaginated?.items || [];
      });
  }
}
