import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import {
  GET_ALL_INVENTORY,
  GET_INVENTORY_SINGLE,
  GET_INVENTORY_PAGINATED,
} from './graphql/inventory.queries';
import { ADD_INVENTORY, UPDATE_INVENTORY } from './graphql/inventory.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class InventoryApi {
  constructor(private apollo: Apollo) {}

  getInventorySingle(where?: any) {
    return this.apollo.watchQuery({
      query: GET_INVENTORY_SINGLE,
      variables: {
        where: where ?? null,
      },
    }).valueChanges;
  }

  getAllInventory(): Observable<any> {
    return this.apollo
      .watchQuery<Query>({
        query: GET_ALL_INVENTORY,
        fetchPolicy: 'cache-and-network',
      })
      .valueChanges.pipe(
        map(({ data }) => {
          return (data.inventoryAll || []).map((inv: any) => ({
            guid: inv.guid,
            item_name: inv.item_name,
            item_type_id: inv.item_type_id,
            description: inv.description,
            quantity_in_stock: inv.quantity_in_stock,
            reorder_level: inv.reorder_level,
            unit_cost: inv.unit_cost,
            unit_of_measure: inv.unit_of_measure,
            supplier: inv.supplier,
            last_restocked: inv.last_restocked,
            created_at: inv.created_at,
            updated_at: inv.updated_at,
          }));
        }),
      );
  }

  getPaginatedInventory(
    skip?: number,
    take?: number,
    where?: any,
    order?: any,
  ) {
    return this.apollo.watchQuery({
      query: GET_INVENTORY_PAGINATED,
      variables: {
        skip: skip ?? null,
        take: take ?? null,
        where: where ?? null,
        order: order ?? null,
      },
    }).valueChanges;
  }

  addInventory(data: any) {
    return this.apollo.mutate({
      mutation: ADD_INVENTORY,
      variables: {
        input: data,
      },
    });
  }

  updateInventory(data: any) {
    return this.apollo.mutate({
      mutation: UPDATE_INVENTORY,
      variables: {
        input: data,
      },
    });
  }
}
