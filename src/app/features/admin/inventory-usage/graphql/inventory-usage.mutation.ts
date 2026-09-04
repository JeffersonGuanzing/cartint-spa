import { gql } from 'apollo-angular';

export const ADD_INVENTORY_USAGE = gql`
  mutation CreateInventoryUsage($input: InventoryUsageDTOInput!) {
    createInventoryUsage(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_INVENTORY_USAGE = gql`
  mutation UpdateInventoryUsage($input: InventoryUsageDTOInput!) {
    updateInventoryUsage(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
