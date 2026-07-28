import { gql } from 'apollo-angular';

export const GET_ALL_INVENTORY = gql`
  query InventoryAll {
    inventoryAll {
      guid
      item_name
      item_type_id
      description
      quantity_in_stock
      reorder_level
      unit_cost
      unit_of_measure
      supplier
      last_restocked
      created_at
      updated_at
    }
  }
`;

export const GET_INVENTORY_PAGINATED = gql`
  query InventoryPaginated(
    $skip: Int
    $take: Int
    $where: inventoryFilterInput
    $order: [inventorySortInput!]
  ) {
    inventoryPaginated(skip: $skip, take: $take, where: $where, order: $order) {
      totalCount
      items {
        guid
        item_name
        item_type_id
        description
        quantity_in_stock
        reorder_level
        unit_cost
        unit_of_measure
        supplier
        last_restocked
        created_at
        updated_at
      }
    }
  }
`;

export const GET_INVENTORY_SINGLE = gql`
  query InventorySingle($where: inventoryFilterInput!) {
    inventorySingle(where: $where) {
      guid
      item_name
      item_type_id
      description
      quantity_in_stock
      reorder_level
      unit_cost
      unit_of_measure
      supplier
      last_restocked
      created_at
      updated_at
    }
  }
`;
