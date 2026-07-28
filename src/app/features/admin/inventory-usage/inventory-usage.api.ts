import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import {
  GET_ALL_INVENTORY_USAGE,
  GET_INVENTORY_USAGE_SINGLE,
  GET_INVENTORY_USAGE_PAGINATED,
} from './graphql/inventory-usage.queries';
import {
  ADD_INVENTORY_USAGE,
  UPDATE_INVENTORY_USAGE,
} from './graphql/inventory-usage.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class InventoryUsageApi {
  constructor(private apollo: Apollo) {}

  getInventoryUsageSingle(where?: any) {
    return this.apollo.watchQuery({
      query: GET_INVENTORY_USAGE_SINGLE,
      variables: {
        where: where ?? null,
      },
    }).valueChanges;
  }

  getAllInventoryUsage(): Observable<any> {
    return this.apollo
      .watchQuery<Query>({
        query: GET_ALL_INVENTORY_USAGE,
        fetchPolicy: 'cache-and-network',
      })
      .valueChanges.pipe(
        map(({ data }) => {
          return (data.inventoryUsageAll || []).map((usage: any) => ({
            guid: usage.guid,
            inventory_id: usage.inventory_id,
            booking_id: usage.booking_id,
            quantity_used: usage.quantity_used,
            usage_date: usage.usage_date,
            item_name: usage.inventory?.item_name || 'N/A',
          }));
        }),
      );
  }

  getPaginatedInventoryUsage(
    skip?: number,
    take?: number,
    where?: any,
    order?: any,
  ) {
    return this.apollo.watchQuery({
      query: GET_INVENTORY_USAGE_PAGINATED,
      variables: {
        skip: skip ?? null,
        take: take ?? null,
        where: where ?? null,
        order: order ?? null,
      },
    }).valueChanges;
  }

  addInventoryUsage(data: any) {
    return this.apollo.mutate({
      mutation: ADD_INVENTORY_USAGE,
      variables: {
        input: data,
      },
    });
  }

  updateInventoryUsage(data: any) {
    return this.apollo.mutate({
      mutation: UPDATE_INVENTORY_USAGE,
      variables: {
        input: data,
      },
    });
  }
}
