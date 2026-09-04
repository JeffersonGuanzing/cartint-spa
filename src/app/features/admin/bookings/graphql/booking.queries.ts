import { gql } from 'apollo-angular';

export const GET_ALL_BOOKINGS = gql`
  query BookingAll {
    bookingAll {
      guid
      service_date
      service_time
      service_location
      longitude
      latitude
      total_amount
      deposit_amount
      created_at

      customer {
        first_name
        last_name
      }

      status {
        guid
        status1
      }
    }
  }
`;

export const GET_BOOKING_SINGLE = gql`
  query BookingSingle($where: bookingsFilterInput!) {
    bookingSingle(where: $where) {
      guid
      service_date
      service_time
      service_location
      longitude
      latitude
      total_amount
      deposit_amount
      created_at
      employee_id
      notes
      cancellation_reason
      customer {
        first_name
        last_name
      }

      status {
        guid
        status1
      }
    }
  }
`;

export const GET_BOOKING_PAGINATED = gql`
  query BookingPaginated(
    $skip: Int
    $take: Int
    $where: bookingsFilterInput
    $order: [bookingsSortInput!]
  ) {
    bookingPaginated(skip: $skip, take: $take, where: $where, order: $order) {
      totalCount
      items {
        guid
        service_date
        service_time
        service_location
        longitude
        latitude
        total_amount
        deposit_amount
        created_at
        employee_id
        customer {
          first_name
          last_name
        }

        status {
          guid
          status1
        }
      }
    }
  }
`;

export const GET_ALL_STATUS = gql`
  query StatusAll {
    statusAll {
      guid
      status1
    }
  }
`;
