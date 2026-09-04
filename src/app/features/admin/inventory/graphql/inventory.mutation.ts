import { gql } from 'apollo-angular';

export const ADD_INVENTORY = gql`
  mutation CreateInventory($input: InventoryDTOInput!) {
    createInventory(input: $input) {
      _success
      _returnData
      code
      label
      message
    }
  }
`;

export const UPDATE_INVENTORY = gql`
  mutation UpdateInventory($input: InventoryDTOInput!) {
    updateInventory(input: $input) {
      _success
      _returnData
      code
      label
      message
      traces
    }
  }
`;
