import { HttpHeaders } from '@angular/common/http';
import { ApolloClientOptions, DefaultOptions, InMemoryCache } from '@apollo/client/core';
import { HttpLink } from 'apollo-angular/http';
import { extractFiles } from 'extract-files';
import { environment } from '../../../environments/environment-staging'; 
import { AuthLinkService } from '../auth/auth-link.service';

/**
 * Factory function to create Apollo Client options.
 */
export function apolloOptionsFactory(httpLink: HttpLink, authLink: AuthLinkService): ApolloClientOptions<unknown> {
  const uri = !environment.DEV ? environment.GRAPHQL_URI : environment.GRAPHQL_URI_DEV;
  console.log('check environment: ', environment)

  const headers = new HttpHeaders().set('GraphQL-preflight', '1');

  const http = httpLink.create({
    uri,
    extractFiles: extractFiles,
    useMultipart: true,
    headers: headers
  });

  // Get the auth link chain (includes error handling)
  const authLinkChain = authLink.createAuthLink();

  // Connect auth link with http link
  const link = authLinkChain.concat(http);

  // Default options - similar to the ones in your old code
  const defaultOptions: DefaultOptions = {
    watchQuery: {
      fetchPolicy: 'no-cache',
      errorPolicy: 'ignore'
    },
    query: {
      fetchPolicy: 'no-cache',
      errorPolicy: 'all'
    },
    mutate: {
      fetchPolicy: 'no-cache',
      errorPolicy: 'all'
    }
  };

  return {
    link,
    cache: new InMemoryCache(),
    defaultOptions
  };
}
