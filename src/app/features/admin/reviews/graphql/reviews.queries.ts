import { gql } from 'apollo-angular';

export const GET_ALL_REVIEWS = gql`
  query ReviewsAll {
    reviewsAll {
      guid
      rating
      comment
      customer_id
      booking_id
      created_at
      customer {
        first_name
        last_name
      }
    }
  }
`;

export const GET_REVIEWS_PAGINATED = gql`
  query ReviewsPaginated(
    $skip: Int
    $take: Int
    $where: reviewsFilterInput
    $order: [reviewsSortInput!]
  ) {
    reviewsPaginated(skip: $skip, take: $take, where: $where, order: $order) {
      totalCount
      items {
        guid
        rating
        comment
        customer_id
        booking_id
        created_at
        customer {
          first_name
          last_name
        }
      }
    }
  }
`;

export const GET_REVIEWS_SINGLE = gql`
  query ReviewsSingle($where: reviewsFilterInput!) {
    reviewsSingle(where: $where) {
      guid
      rating
      comment
      customer_id
      booking_id
      created_at
      customer {
        guid
        first_name
        last_name
      }
    }
  }
`;
