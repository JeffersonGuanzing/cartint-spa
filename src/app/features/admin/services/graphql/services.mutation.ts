import { gql } from 'apollo-angular';

export const ADD_SERVICE = gql`
  mutation CreateServices($input: ServicesDTOInput!) {
    createServices(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_SERVICE = gql`
  mutation UpdateServices($input: ServicesDTOInput!) {
    updateServices(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;