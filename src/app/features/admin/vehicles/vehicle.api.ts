import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import { GET_ALL_VEHICLE, GET_VEHICLE_SINGLE, GET_VEHICLE_PAGINATED, GET_VEHICLE_TYPE } from './graphql/vehicle.queries';
import { ADD_VEHICLE, UPDATE_VEHICLE } from './graphql/vehicle.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VehicleApi {

    constructor(private apollo: Apollo) { }

    getVehicleSingle(where?: any) {
        return this.apollo.watchQuery({
            query: GET_VEHICLE_SINGLE,
            variables: {
                where: where ?? null,
            }
        }).valueChanges;
    }

    getAllVehicle(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_ALL_VEHICLE,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.vehicleAll || []).map((e: any) => ({
                    guid: e.guid,
                    customer_id: e.customer_id,
                    vehicle_type_id: e.vehicle_type_id,
                    make: e.make,
                    model: e.model,
                    year: e.year,
                    color: e.color,
                    license_plate: e.license_plate,
                    created_at: e.created_at,
                    updated_at: e.updated_at,
                    vehicle_type: e.vehicle_type ? {
                        guid: e.vehicle_type.guid,
                        type_name: e.vehicle_type.type_name,
                        price_multiplier: e.vehicle_type.price_multiplier,
                        created_at: e.vehicle_type.created_at,
                    } : null,
                }));
            })
        );
    }

    getAllVehicleType(): Observable<any> {
        return this.apollo.watchQuery<Query>({
            query: GET_VEHICLE_TYPE,
            fetchPolicy: 'cache-and-network'
        }).valueChanges.pipe(
            map(({ data }) => {
                return (data.vehicleTypeAll || []).map((s: any) => ({
                    guid: s.guid,
                    type_name: s.type_name,
                    price_multiplier: s.price_multiplier,
                    created_at: s.created_at,
                }));
            })
        );
    }

    getPaginatedVehicle(skip?: number, take?: number, where?: any, order?: any) {
        return this.apollo.watchQuery({
            query: GET_VEHICLE_PAGINATED,
            variables: {
                skip: skip ?? null,
                take: take ?? null,
                where: where ?? null,
                order: order ?? null,
            }
        }).valueChanges;
    }

    addVehicle(data: any) {
        return this.apollo.mutate({
            mutation: ADD_VEHICLE,
            variables: {
                input: data
            }
        });
    }

    updateVehicle(data: any) {
        return this.apollo.mutate({
            mutation: UPDATE_VEHICLE,
            variables: {
                input: data
            }
        });
    }
}