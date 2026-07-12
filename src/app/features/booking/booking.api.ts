import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { CREATE_BOOKING, CREATE_BOOKING_SERVICES } from './graphql/booking.mutation';

@Injectable({ providedIn: 'root' })
export class BookingApi {

    constructor(private apollo: Apollo) { }

    createBooking(data: any) {
        return this.apollo.mutate({
            mutation: CREATE_BOOKING,
            variables: {
                input: data
            }
        });
    }

    createBookingServices(data: any) {
        return this.apollo.mutate({
            mutation: CREATE_BOOKING_SERVICES,
            variables: {
                input: data
            }
        });
    }
}
