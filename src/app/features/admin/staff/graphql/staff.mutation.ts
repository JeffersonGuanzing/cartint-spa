import { gql } from 'apollo-angular';

export const ADD_STAFF = gql`
  mutation CreateEmployee($input: EmployeeDTOInput!) {
    createEmployee(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_STAFF = gql`
  mutation UpdateEmployee($input: EmployeeDTOInput!) {
    updateEmployee(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;