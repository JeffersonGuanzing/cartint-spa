import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map } from 'rxjs';
import {
  GET_ALL_REVIEWS,
  GET_REVIEWS_SINGLE,
  GET_REVIEWS_PAGINATED,
} from './graphql/reviews.queries';
import { ADD_REVIEWS, UPDATE_REVIEWS } from './graphql/reviews.mutation';
import { Query } from '../../../graphql/graphql';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReviewsApi {
  constructor(private apollo: Apollo) {}

  getReviewsSingle(where?: any) {
    return this.apollo.watchQuery({
      query: GET_REVIEWS_SINGLE,
      variables: {
        where: where ?? null,
      },
    }).valueChanges;
  }

  getAllReviews(): Observable<any> {
    return this.apollo
      .watchQuery<Query>({
        query: GET_ALL_REVIEWS,
        fetchPolicy: 'cache-and-network',
      })
      .valueChanges.pipe(
        map(({ data }) => {
          return (data.reviewsAll || []).map((review: any) => ({
            guid: review.guid,
            rating: review.rating,
            comment: review.comment,
            customer_id: review.customer_id,
            booking_id: review.booking_id,
            created_at: review.created_at,
            customer_name:
              `${review.customer?.first_name} ${review.customer?.last_name}` ||
              'N/A',
          }));
        }),
      );
  }

  getPaginatedReviews(skip?: number, take?: number, where?: any, order?: any) {
    return this.apollo.watchQuery({
      query: GET_REVIEWS_PAGINATED,
      variables: {
        skip: skip ?? null,
        take: take ?? null,
        where: where ?? null,
        order: order ?? null,
      },
    }).valueChanges;
  }

  addReviews(data: any) {
    return this.apollo.mutate({
      mutation: ADD_REVIEWS,
      variables: {
        input: data,
      },
    });
  }

  updateReviews(data: any) {
    return this.apollo.mutate({
      mutation: UPDATE_REVIEWS,
      variables: {
        input: data,
      },
    });
  }
}
