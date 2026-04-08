import { Router } from '@angular/router';
import { inject, Injectable, Injector } from '@angular/core';
import { ApolloLink, Operation, NextLink, Observable as ApolloObservable } from '@apollo/client/core';
import { onError } from '@apollo/client/link/error';
import { from } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { KeycloakAuthService } from './keycloak-auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthLinkService {
  private readonly _keycloakService = inject(KeycloakAuthService);
  private readonly _router = inject(Router);
  private readonly _injector = inject(Injector);

  /**
   * Creates an Apollo Link that handles authentication and error handling.
   * This link will add the Keycloak token to the request headers if the user is logged in,
   * and handle specific GraphQL errors related to authentication.
   */
  public createAuthLink(): ApolloLink {
    // Auth token link - adds the token to requests
    const authMiddleware = new ApolloLink((operation: Operation, forward: NextLink) => {
      return new ApolloObservable((observer) => {
        from(this._keycloakService.isLoggedIn())
          .pipe(
            switchMap(async (isLoggedIn) => {
              if (isLoggedIn) {
                const token = await this._keycloakService.getToken();
                
                const headers: Record<string, string> = {
                  Authorization: `Bearer ${token}`
                };                

                operation.setContext(({ headers: existingHeaders = {} }) => ({
                  headers: {
                    ...existingHeaders,
                    ...headers
                  }
                }));
              }
              // This returns the Apollo Observable
              return forward(operation);
            })
          )
          .subscribe({
            next: (forwardObservable) => {
              // Now we subscribe to the Apollo Observable returned by forward()
              forwardObservable.subscribe({
                next: (result) => observer.next(result),
                error: (error) => observer.error(error),
                complete: () => observer.complete()
              });
            },
            error: (error) => observer.error(error)
          });
      });
    });

    // Error handling link - handles auth errors specifically
    const errorLink = onError(({ graphQLErrors, networkError }) => {
      if (graphQLErrors) {
        for (const err of graphQLErrors) {
          // Check for authentication errors
          if (err.extensions?.['code'] === 'AUTH_NOT_AUTHENTICATED' || err.message.includes('not authenticated')) {
            if (this._router.url.startsWith('/public')) {
              return; // don't redirect
            }

            console.log('User is not authenticated, redirecting to login');
            // Redirect to log in
            this._keycloakService.login();
          }
        }
      }

      if (networkError) {
        console.error(`[Network error]: ${JSON.stringify(networkError, null, 2)}`);
      }
    });

    // Combine the links
    return ApolloLink.from([errorLink, authMiddleware]);
  }
}
