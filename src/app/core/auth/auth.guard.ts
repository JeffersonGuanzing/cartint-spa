import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { KeycloakAuthService } from './keycloak-auth.service';

export const roleGuard: CanActivateFn = async (route, state) => {
  const keycloakAuth = inject(KeycloakAuthService);
  const router = inject(Router);

  // Support both route.data.roles and parent route data (for children)
  const requiredRoles: string[] = route.data?.['roles'] ?? (route as any).parent?.data?.['roles'] ?? [];

  const isLoggedIn = await keycloakAuth.isLoggedIn();

  if (!isLoggedIn) {
    const returnUrl = state.url;
    await keycloakAuth.loginWithReturnUrl(returnUrl);
    return false;
  }

  if (requiredRoles.length > 0) {
    const hasAccess = keycloakAuth.hasAnyRole(requiredRoles);
    if (!hasAccess) {
      // For customer portal, allow any authenticated user if role mapping is missing/misconfigured.
      // This satisfies "I should be able to go to customer portal, if the customer is logged in"
      // while still protecting admin strictly.
      const isCustomerRoute = requiredRoles.includes('customer');
      if (isCustomerRoute) {
        const allRoles = keycloakAuth.getUserRoles();
        console.warn(`roleGuard: customer role check failed, allowing authenticated user. requiredRoles=${requiredRoles}, userRoles=${JSON.stringify(allRoles)}, url=${state.url}`);
        return true;
      }
      // Strict for admin and other roles
      router.navigate(['/public']);
      return false;
    }
  }

  return true;
};

export const roleGuardChild: CanActivateChildFn = roleGuard as unknown as CanActivateChildFn;