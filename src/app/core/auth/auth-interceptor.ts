import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError, from, switchMap } from 'rxjs';
import { KeycloakAuthService } from './keycloak-auth.service';

/**
 * Auth Interceptor to handle authentication for HTTP requests.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip GraphQL requests (handled by Apollo AuthLink)
  if (req.url.includes('/graphql')) {
    return next(req);
  }

  const keycloakService = inject(KeycloakAuthService);

  // Skip auth for public routes
  if (req.url.includes('/public/')) {
    return next(req);
  }

  return from(keycloakService.isLoggedIn()).pipe(
    switchMap(isLoggedIn => {
      if (!isLoggedIn) {
        return next(req);
      }

      return from(keycloakService.getToken()).pipe(
        switchMap(token => {
          const authReq = req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`
            }
          });

          return next(authReq).pipe(
            catchError((err) => {
              // Check if it's a 401 error (Unauthorized)
              if (err instanceof HttpErrorResponse && err.status === 401) {
                // Do not auto-redirect for booking or public pages - let caller handle
                const currentUrl = window.location.pathname;
                if (currentUrl.startsWith('/book') || currentUrl.startsWith('/public') || currentUrl.startsWith('/register')) {
                  return throwError(() => err);
                }
                keycloakService.login(); // Trigger login on 401 Unauthorized for protected routes
              }
              return throwError(() => err); // Rethrow the error after handling
            })
          );
        })
      );
    })
  );
};
