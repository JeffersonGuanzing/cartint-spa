import { gql } from 'apollo-angular';

export const ADD_BOOKING = gql`
  mutation CreateBooking($input: BookingDTOInput!) {
    createBooking(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_BOOKING = gql`
  mutation UpdateBooking($input: BookingDTOInput!) {
    updateBooking(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
