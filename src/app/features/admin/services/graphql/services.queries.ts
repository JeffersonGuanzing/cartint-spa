import { gql } from 'apollo-angular';

export const GET_ALL_SERVICES = gql`
  query ServicesAll {
    servicesAll {
      guid
      category_id
      name
      description
      base_price
      estimated_duration
      service_type { 
        name
        description
      }
      category {
        name
        description 
      }
    }
  }
`;

export const GET_SERVICES_PAGINATED = gql`
  query ServicesPaginated(
    $skip: Int
    $take: Int
    $where: servicesFilterInput
    $order: [servicesSortInput!]
  ) {
    servicesPaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        category_id
        name
        description
        service_type_id
        base_price
        estimated_duration
        _active
        _deleted
        created_at
        updated_at
        category {
          guid 
          name
        }
      }
    }
  }
`;

export const GET_SERVICE_SINGLE = gql`
  query ServicesSingle($where: servicesFilterInput) {
    servicesSingle(where: $where) {
      guid
      category_id
      name
      description
      service_type_id
      base_price
      estimated_duration
      _active
      _deleted
      created_at
      updated_at
    }
  }
`;

export const GET_SERVICE_CATEGORIES = gql`
  query ServiceCategoriesAll {
    serviceCategoriesAll {
        guid
        name
        description
        created_at
        _active
        _deleted
    }
  }
`;

export const GET_SERVICE_TYPES = gql`
  query ServiceTypeAll {
    serviceTypeAll {
        guid
        name
        description
        created_at
        _active
        _deleted
    }
  }
`;