import { gql } from 'apollo-angular';

export const GET_ALL_CUSTOMERS = gql`
  query CustomersAll {
    customersAll {
      guid
      first_name
      last_name
      email
      phone
      city
      address
      postal_code
      created_at
      updated_at
      vehicles {
        guid
      }
    }
  }
`;

export const GET_CUSTOMERS_PAGINATED = gql`
  query CustomersPaginated(
    $skip: Int
    $take: Int
    $where: customersFilterInput
    $order: [customersSortInput!]
  ) {
    customersPaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        first_name
        last_name
        email
        phone
        city
        address
        postal_code
        created_at
        updated_at
        vehicles {
          guid
        }
      }
    }
  }
`;

export const GET_CUSTOMER_SINGLE = gql`
  query CustomersSingle($where: customersFilterInput!) {
     customersSingle(where: $where) {
      guid
      first_name
      last_name
      email
      phone
      city
      address
      postal_code
      created_at
      updated_at
    }
  }
`;
