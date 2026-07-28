import { gql } from 'apollo-angular';

export const ADD_REVIEWS = gql`
  mutation CreateReviews($input: ReviewsDTOInput!) {
    createReviews(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_REVIEWS = gql`
  mutation UpdateReviews($input: ReviewsDTOInput!) {
    updateReviews(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
