import { gql } from 'apollo-angular';

export const ADD_SCHEDULE = gql`
  mutation CreateEmployeeSchedules($input: EmployeeSchedulesDTOInput!) {
    createEmployeeSchedules(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_SCHEDULE = gql`
  mutation UpdateEmployeeSchedules($input: EmployeeSchedulesDTOInput!) {
    updateEmployeeSchedules(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
