import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';
import { GET_ALL_BOOKINGS, GET_BOOKING_SINGLE, GET_BOOKING_PAGINATED, GET_ALL_STATUS } from './graphql/booking.queries';
import { ADD_BOOKING, UPDATE_BOOKING } from './graphql/booking.mutation';
import { state } from '@angular/animations';

@Injectable({
  providedIn: 'root'
})
export class BookingApiService {

  constructor(private apollo: Apollo) { }

  getAllBookings(): Observable<any> {
    return this.apollo.watchQuery<Query>({
      query: GET_ALL_BOOKINGS,
      fetchPolicy: 'cache-and-network'
    }).valueChanges.pipe(
      map(({ data }) => {
        return (data.bookingAll || []).map((b: any) => ({
          guid: b.guid!,
          customer_name: `${b.customer?.first_name ?? ''} ${b.customer?.last_name ?? ''}`
            .trim() || 'Unknown Customer',
          service_date: b.service_date!,
          service_time: b.service_time!,
          service_location: b.service_location!,
          status: b.status?.status1 ?? 'Unknown',
          total_amount: b.total_amount ?? 0
        }));
      })
    );
  }

  getAllStatus(): Observable<any> {
    return this.apollo.watchQuery<Query>({
      query: GET_ALL_STATUS,
      fetchPolicy: 'cache-and-network'
    }).valueChanges.pipe(
      map(({ data }) => {
        return (data.statusAll || []).map((b: any) => ({
          guid: b.guid!,
          status1: b.status1
        }));
      })
    );
  }

  getBookingSingle(where?: any) {
    return this.apollo.watchQuery({
      query: GET_BOOKING_SINGLE,
      variables: {
        where: where ?? null,
      }
    }).valueChanges;
  }

  getBookingPaginated(skip?: number, take?: number, where?: any, order?: any) {
    return this.apollo.watchQuery({
      query: GET_BOOKING_PAGINATED,
      variables: {
        skip: skip ?? null,
        take: take ?? null,
        where: where ?? null,
        order: order ?? null,
      }
    }).valueChanges;
  }

  addBooking(data: any) {
    return this.apollo.mutate({
      mutation: ADD_BOOKING,
      variables: {
        input: data
      }
    });
  }

  updateBooking(data: any) {
    return this.apollo.mutate({
      mutation: UPDATE_BOOKING,
      variables: {
        input: data
      }
    });
  }

}
