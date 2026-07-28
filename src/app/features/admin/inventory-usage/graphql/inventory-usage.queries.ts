import { gql } from 'apollo-angular';

export const GET_ALL_INVENTORY_USAGE = gql`
  query InventoryUsageAll {
    inventoryUsageAll {
      guid
      inventory_id
      booking_id
      quantity_used
      usage_date
      inventory {
        item_name
      }
    }
  }
`;

export const GET_INVENTORY_USAGE_PAGINATED = gql`
  query InventoryUsagePaginated(
    $skip: Int
    $take: Int
    $where: inventory_usageFilterInput
    $order: [inventory_usageSortInput!]
  ) {
    inventoryUsagePaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        inventory_id
        booking_id
        quantity_used
        usage_date
        inventory {
          item_name
        }
      }
    }
  }
`;

export const GET_INVENTORY_USAGE_SINGLE = gql`
  query InventoryUsageSingle($where: inventory_usageFilterInput!) {
    inventoryUsageSingle(where: $where) {
      guid
      inventory_id
      booking_id
      quantity_used
      usage_date
      inventory {
        guid
        item_name
      }
    }
  }
`;
