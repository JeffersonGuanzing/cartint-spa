import { gql } from 'apollo-angular';

export const CREATE_BOOKING = gql`
  mutation CreateBooking($input: BookingDTOInput!) {
    createBooking(input: $input) {
      _success
      _returnData
      code
      label
      message
      data {
        guid
      }
    }
  }
`;

export const CREATE_BOOKING_SERVICES = gql`
  mutation CreateBookingServices($input: BookingServicesDTOInput!) {
    createBookingServices(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;
