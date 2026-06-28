import { gql } from 'apollo-angular';

export const GET_ALL_STAFF = gql`
  query EmployeeAll {
    employeeAll {
      guid
      first_name
      last_name
      email
      phone
      role_id
      hire_date
      is_active
      hourly_rate
      created_at
      updated_at
      role {
          guid
          name
          description
          created_at
      }
    }
  }
`;

export const GET_STAFF_PAGINATED = gql`
  query EmployeePaginated(
    $skip: Int
    $take: Int
    $where: employeesFilterInput
    $order: [employeesSortInput!]
  ) {
    employeePaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        first_name
        last_name
        email
        phone
        role_id
        hire_date
        is_active
        hourly_rate
        created_at
        updated_at
        role {
          guid
          name
          description
          created_at
        }
      }
    }
  }
`;

export const GET_STAFF_SINGLE = gql`
  query EmployeeSingle($where: employeesFilterInput!) {
     employeeSingle(where: $where) {
      guid
      first_name
      last_name
      email
      phone
      role_id
      hire_date
      is_active
      hourly_rate
      role {
        guid
        name
        description
      }
    }
  }
`;

export const GET_STAFF_ROLE = gql`
  query RoleAll {
    roleAll {
      guid
      name
      description
    }
  }
`;