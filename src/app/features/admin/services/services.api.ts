import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import { GET_ALL_SERVICES, GET_SERVICE_CATEGORIES, GET_SERVICE_SINGLE, GET_SERVICE_TYPES, GET_SERVICES_PAGINATED } from './graphql/services.queries';
import { ADD_SERVICE, UPDATE_SERVICE } from './graphql/services.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

export interface ServiceVM {
    guid: string;
    name: string;
    category: string;
    base_price: string;
    estimated_duration: number;
}

@Injectable({ providedIn: 'root' })
export class ServicesApi {

    constructor(private apollo: Apollo) { }

    getServiceSingle(where?: any) {
        return this.apollo.watchQuery({
            query: GET_SERVICE_SINGLE,
            variables: {
                where: where ?? null,
            }
        }).valueChanges;
    }

    getAllServices(): Observable<ServiceVM[]> {
        return this.apollo.watchQuery<Query>({
            query: GET_ALL_SERVICES,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.servicesAll || []).map(s => ({
                    guid: s.guid!,
                    name: s.name,
                    category: s.category?.name!,
                    base_price: s.base_price!,
                    description: s.description,
                    estimated_duration: s.estimated_duration!,
                }));
            })
        );
    }

    getAllServiceCategories(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_SERVICE_CATEGORIES,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.serviceCategoriesAll || []).map(s => ({
                    guid: s.guid!,
                    name: s.name,
                    description: s.description
                }));
            })
        );
    }

    getAllServiceTypes(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_SERVICE_TYPES,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.serviceTypeAll || []).map(s => ({
                    guid: s.guid!,
                    name: s.name,
                    description: s.description
                }));
            })
        );
    }

    getPaginatedServices(skip?: number, take?: number, where?: any, order?: any) {
        return this.apollo.watchQuery({
            query: GET_SERVICES_PAGINATED,
            variables: {
                skip: skip ?? null,
                take: take ?? null,
                where: where ?? null,
                order: order ?? null,
            }
        }).valueChanges;
    }

    addService(data: any) {
        return this.apollo.mutate({
            mutation: ADD_SERVICE,
            variables: {
                input: data
            }
        });
    }

    updateService(data: any) {
        return this.apollo.mutate({
            mutation: UPDATE_SERVICE,
            variables: {
                input: data
            }
        });
    }
}
