import { gql } from 'apollo-angular';

export const GET_ALL_EMPLOYEE_SCHEDULES = gql`
  query EmployeeSchedulesAll {
    employeeSchedulesAll {
      guid
      employee_id
      work_date
      start_time
      end_time
      is_available
      notes
      created_at
    }
  }
`;

export const GET_EMPLOYEE_SCHEDULES_PAGINATED = gql`
  query EmployeeSchedulesPaginated(
    $skip: Int
    $take: Int
    $where: employee_schedulesFilterInput
    $order: [employee_schedulesSortInput!]
  ) {
    employeeSchedulesPaginated(
      skip: $skip
      take: $take
      where: $where
      order: $order
    ) {
      totalCount
      items {
        guid
        employee_id
        work_date
        start_time
        end_time
        is_available
        notes
        created_at
      }
    }
  }
`;

export const GET_EMPLOYEE_SCHEDULES_SINGLE = gql`
  query EmployeeSchedulesSingle($where: employee_schedulesFilterInput!) {
    employeeSchedulesSingle(where: $where) {
      guid
      employee_id
      work_date
      start_time
      end_time
      is_available
      notes
      created_at
    }
  }
`;
