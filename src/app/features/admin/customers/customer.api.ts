import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import { GET_ALL_CUSTOMERS, GET_CUSTOMER_SINGLE, GET_CUSTOMERS_PAGINATED } from './graphql/customer.queries';
import { ADD_CUSTOMER, UPDATE_CUSTOMER } from './graphql/customer.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerApi {

    constructor(private apollo: Apollo) { }

    getCustomerSingle(where?: any) {
        return this.apollo.watchQuery({
            query: GET_CUSTOMER_SINGLE,
            variables: {
                where: where ?? null,
            }
        }).valueChanges;
    }

    getAllCustomers(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_ALL_CUSTOMERS,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.customersAll || []).map((c: any) => ({
                    guid: c.guid,
                    full_name: `${c.first_name} ${c.last_name}`,
                    first_name: c.first_name,
                    last_name: c.last_name,
                    email: c.email,
                    phone: c.phone,
                    city: c.city,
                    address: c.address,
                    postal_code: c.postal_code,
                    vehicles_count: c.vehicles?.length || 0,
                    created_at: c.created_at,
                    updated_at: c.updated_at
                }));
            })
        );
    }

    getPaginatedCustomers(skip?: number, take?: number, where?: any, order?: any) {
        return this.apollo.watchQuery({
            query: GET_CUSTOMERS_PAGINATED,
            variables: {
                skip: skip ?? null,
                take: take ?? null,
                where: where ?? null,
                order: order ?? null,
            }
        }).valueChanges;
    }

    addCustomer(data: any) {
        return this.apollo.mutate({
            mutation: ADD_CUSTOMER,
            variables: {
                input: data
            }
        });
    }

    updateCustomer(data: any) {
        return this.apollo.mutate({
            mutation: UPDATE_CUSTOMER,
            variables: {
                input: data
            }
        });
    }
}
