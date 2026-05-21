import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import { GET_ALL_STAFF, GET_STAFF_SINGLE, GET_STAFF_PAGINATED, GET_STAFF_ROLE } from './graphql/staff.queries';
import { ADD_STAFF, UPDATE_STAFF } from './graphql/staff.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StaffApi {

    constructor(private apollo: Apollo) { }

    getStaffSingle(where?: any) {
        return this.apollo.watchQuery({
            query: GET_STAFF_SINGLE,
            variables: {
                where: where ?? null,
            }
        }).valueChanges;
    }

    getAllStaff(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_ALL_STAFF,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.employeeAll || []).map((e: any) => ({
                    guid: e.guid,
                    full_name: `${e.first_name} ${e.last_name}`,
                    email: e.email,
                    role: e.role?.name,
                    hire_date: e.hire_date,
                    is_active: e.is_active
                }));
            })
        );
    }

    getAllStaffRole(): Observable<any>{
        return this.apollo.watchQuery<Query>({
          query: GET_STAFF_ROLE ,
          fetchPolicy: 'cache-and-network' 
        }).valueChanges.pipe(
            map(({data}) => {
                return (data.roleAll || []).map(s => ({
                    guid: s.guid!,
                    name: s.name,
                    description: s.description
                }));
            })
        );
    }

    getPaginatedStaff(skip?: number, take?: number, where?: any, order?: any) {
        return this.apollo.watchQuery({
            query: GET_STAFF_PAGINATED,
            variables: {
                skip: skip ?? null,
                take: take ?? null,
                where: where ?? null,
                order: order ?? null,
            }
        }).valueChanges;
    }

    addStaff(data: any) {
        return this.apollo.mutate({
            mutation: ADD_STAFF,
            variables: {
                input: data
            }
        });
    }

    updateStaff(data: any) {
        return this.apollo.mutate({
            mutation: UPDATE_STAFF,
            variables: {
                input: data
            }
        });
    }
}
