import { gql } from 'apollo-angular';

export const ADD_CUSTOMER = gql`
  mutation CreateCustomers($input: CustomersDTOInput!) {
    createCustomers(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_CUSTOMER = gql`
  mutation UpdateCustomers($input: CustomersDTOInput!) {
    updateCustomers(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
