import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import {
  GET_ALL_EMPLOYEE_SCHEDULES,
  GET_EMPLOYEE_SCHEDULES_SINGLE,
  GET_EMPLOYEE_SCHEDULES_PAGINATED,
} from './graphql/schedule.queries';
import { ADD_SCHEDULE, UPDATE_SCHEDULE } from './graphql/schedule.mutations';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ScheduleApiService {
  constructor(private apollo: Apollo) {}

  getEmployeeSchedulesSingle(where?: any) {
    return this.apollo.watchQuery({
      query: GET_EMPLOYEE_SCHEDULES_SINGLE,
      variables: {
        where: where ?? null,
      },
    }).valueChanges;
  }

  getAllEmployeeSchedules(): Observable<any> {
    return this.apollo
      .watchQuery<Query>({
        query: GET_ALL_EMPLOYEE_SCHEDULES,
        fetchPolicy: 'cache-and-network',
      })
      .valueChanges.pipe(
        map(({ data }) => {
          return (data.customersAll || []).map((c: any) => ({
            guid: c.guid,
            employee_id: `${c.first_name} ${c.last_name}`,
            work_date: c.first_name,
            start_time: c.last_name,
            end_time: c.email,
            is_available: c.phone,
            notes: c.city,
            created_at: c.address,
          }));
        }),
      );
  }

  getPaginatedEmployeeSchedules(
    skip?: number,
    take?: number,
    where?: any,
    order?: any,
  ) {
    return this.apollo.watchQuery({
      query: GET_EMPLOYEE_SCHEDULES_PAGINATED,
      variables: {
        skip: skip ?? null,
        take: take ?? null,
        where: where ?? null,
        order: order ?? null,
      },
    }).valueChanges;
  }

  addEmployeeSchedules(data: any) {
    return this.apollo.mutate({
      mutation: ADD_SCHEDULE,
      variables: {
        input: data,
      },
    });
  }

  updateEmployeeSchedules(data: any) {
    return this.apollo.mutate({
      mutation: UPDATE_SCHEDULE,
      variables: {
        input: data,
      },
    });
  }
}
