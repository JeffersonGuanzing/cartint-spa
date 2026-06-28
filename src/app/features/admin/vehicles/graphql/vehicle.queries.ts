import { gql } from 'apollo-angular';

export const GET_ALL_VEHICLE = gql`
  query VehicleAll {
    vehicleAll {
      guid
        customer_id
        vehicle_type_id
        make
        model
        year
        color
        license_plate
        created_at
        updated_at
        vehicle_type {
          guid
          type_name
          price_multiplier
          created_at
        }
        customer {
          guid
          first_name
          last_name
        }
    }
  }
`;

export const GET_VEHICLE_PAGINATED = gql`
  query VehiclePaginated(
    $skip: Int
    $take: Int
    $where: vehiclesFilterInput
    $order: [vehiclesSortInput!]
  ) {
    vehiclePaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        customer_id
        vehicle_type_id
        make
        model
        year
        color
        license_plate
        created_at
        updated_at
        vehicle_type {
          guid
          type_name
          price_multiplier
          created_at
        }
        customer {
          guid
          first_name
          last_name
        }
      }
    }
  }
`;

export const GET_VEHICLE_SINGLE = gql`
  query VehicleSingle($where: vehiclesFilterInput!) {
     vehicleSingle(where: $where) {
      guid
      customer_id
      vehicle_type_id
      make
      model
      year
      color
      license_plate
      created_at
      updated_at
      vehicle_type {
        guid
        type_name
        price_multiplier
        created_at
      }
      customer {
        guid
        first_name
        last_name
      }
    }
  }
`;

export const GET_VEHICLE_TYPE = gql`
  query VehicleTypeAll {
    vehicleTypeAll {
      guid
      type_name
      price_multiplier
      created_at
    }
  }
`;