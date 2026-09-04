import { Router } from '@angular/router';
import { inject, Injectable, Injector } from '@angular/core';
import { ApolloLink } from '@apollo/client/core';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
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
    const authMiddleware = setContext(async (_, { headers }) => {
      try {
        const isLoggedIn = await this._keycloakService.isLoggedIn();
        if (isLoggedIn) {
          const token = await this._keycloakService.getToken();
          return {
            headers: {
              ...headers,
              Authorization: `Bearer ${token}`
            }
          };
        }
      } catch (error) {
        console.error('Error fetching token for GraphQL request:', error);
      }
      return { headers };
    });

    // Error handling link - handles auth errors specifically
    const errorLink = onError(({ graphQLErrors, networkError }) => {
      if (graphQLErrors) {
        for (const err of graphQLErrors) {
          // Check for authentication errors
          if (err.extensions?.['code'] === 'AUTH_NOT_AUTHENTICATED' || err.message.includes('not authenticated')) {
            if (this._router.url.startsWith('/public') || this._router.url.startsWith('/book') || this._router.url.startsWith('/register')) {
              return; // don't redirect for public/booking flows - let component prompt login
            }

            console.log('User is not authenticated, redirecting to login');
            // Redirect to log in
            this._keycloakService.loginWithReturnUrl(this._router.url);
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
