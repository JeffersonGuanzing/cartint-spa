import { inject } from '@angular/core';
import { CanActivateChild, CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { KeycloakAuthService } from './keycloak-auth.service';

export const roleGuard = (requiredRoles: string[]): CanActivateChildFn => {
  return async (route, state) => {
    const keycloakAuth = inject(KeycloakAuthService);
    const router = inject(Router);

    const isLoggedIn = await keycloakAuth.isLoggedIn();

    if (!isLoggedIn) {
      await keycloakAuth.login();
      return false;
    }

    const hasAccess = keycloakAuth.hasAnyRole(requiredRoles);
    var role = keycloakAuth.getUserRoles(); 
    console.log('Roles:', role);

    if (!hasAccess) {
      router.navigate(['/unauthorized']); // redirect to an unauthorized page
      return false;
    }

    return true;
  };
};