import { gql } from 'apollo-angular';

export const ADD_VEHICLE = gql`
  mutation CreateVehicle($input: VehicleDTOInput!) {
    createVehicle(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_VEHICLE = gql`
  mutation UpdateVehicle($input: VehicleDTOInput!) {
    updateVehicle(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;