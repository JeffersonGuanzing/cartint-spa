import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ButtonModule } from 'primeng/button';
import { ColumnDef, ActionDef, Breadcrumb } from '../../../shared/components/index';
import { Query } from '../../../graphql/graphql';
import { gql, Apollo } from 'apollo-angular';

const GET_BOOKINGS = gql`
  query BookingAll {
    bookingAll {
        guid
        service_date
        service_time
        service_location
        total_amount
        deposit_amount
        created_at
        
        customer { 
          first_name
          last_name
        }

        status { 
          status1
        }
    }
  }

`;

interface BookingVM {
  guid: string;
  customer_name: string;
  service_date: string;
  service_time: string;
  service_location: string;
  status: string;
  total_amount: number;
}

@Component({
  selector: 'app-bookings-list',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, DataTableComponent, ButtonModule],
  templateUrl: './bookings-list.component.html',
  styleUrl: './bookings-list.component.scss'
})
export class BookingsListComponent implements OnInit {
  bookings: BookingVM[] = [];

  constructor(private _apollo: Apollo) {

  }

  ngOnInit(): void {
    this.getBookings();
  }

  breadcrumbs: Breadcrumb[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Bookings' }
  ];

  columns: ColumnDef[] = [
    { field: 'customer_name', header: 'Customer', sortable: true },
    { field: 'service_date', header: 'Date', type: 'date', sortable: true },
    { field: 'service_time', header: 'Time' },
    { field: 'service_location', header: 'Location' },
    { field: 'status', header: 'Status', type: 'badge' },
    { field: 'total_amount', header: 'Total', type: 'currency', sortable: true }
  ];

  actions: ActionDef[] = [
    { label: 'Edit', icon: 'pi pi-pencil', severity: 'info', tooltip: 'Edit Booking' },
    { label: 'View', icon: 'pi pi-eye', severity: 'success', tooltip: 'View Details' },
    { label: 'Delete', icon: 'pi pi-trash', severity: 'danger', tooltip: 'Cancel Booking' }
  ];

  getBookings() {
    this._apollo.watchQuery<Query>({
      query: GET_BOOKINGS,
      fetchPolicy: 'cache-and-network'
    }).valueChanges
      .subscribe(({ data }) => {

        const rawBookings = data.bookingAll || [];

        this.bookings = rawBookings.map((booking) => ({
          guid: booking.guid!,
          customer_name: `${booking.customer?.first_name ?? ''} ${booking.customer?.last_name ?? ''}`
            .trim() || 'Unknown Customer',
          service_date: booking.service_date!,
          service_time: booking.service_time!,
          service_location: booking.service_location!,
          status: booking.status?.status1 ?? 'Unknown',
          total_amount: booking.total_amount ?? 0
        }));
      });
  }
}
