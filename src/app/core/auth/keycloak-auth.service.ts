import { inject, Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, startWith, Subscription } from 'rxjs';
import { KeycloakProfile } from 'keycloak-js';
import { Route, Router } from '@angular/router';
import { KeycloakOptions, KeycloakService, KeycloakEventTypeLegacy } from 'keycloak-angular';
import { keycloakConfig } from './keycloak.config';
import { EXCLUDED_AUTH_PATTERNS, AUTH_MARKER } from '../constant/cartint.constant';

@Injectable({
  providedIn: 'root'
})
export class KeycloakAuthService implements OnDestroy {
  private _keycloackAuthService = inject(KeycloakService);
  private router = inject(Router);

  private _profile = new BehaviorSubject<KeycloakProfile | null>(null);
  public profile$ = this._profile.asObservable();

  private _authSucess = new BehaviorSubject<boolean>(false);
  public authSucess$ = this._authSucess.asObservable();

  private _iniitialized = new BehaviorSubject<boolean>(false);
  public initialized$ = this._iniitialized.asObservable();

  private keycloackEventsSubscription: Subscription | null = null;

  constructor() { }

  public ngOnDestroy(): void {
    if (this.keycloackEventsSubscription) {
      this.keycloackEventsSubscription.unsubscribe();
    }
  }

  /* Initializes the Keycloak authentication service. */
  public async init(): Promise<boolean> {
    const options: KeycloakOptions = {
      config: keycloakConfig,
      initOptions: {
        onLoad: 'login-required',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        flow: 'standard'
      },
      enableBearerInterceptor: true,
      bearerPrefix: 'Bearer',
      bearerExcludedUrls: []
    };

    try {
      const initialized = await this._keycloackAuthService.init(options);

      if (initialized) {
        this.setupUserProfileObservable();
        this._iniitialized.next(true);

        // If already logged in on initial load, fetch the profile immediately
        if (this._keycloackAuthService.isLoggedIn()) {
          try {
            const profile = await this._keycloackAuthService.loadUserProfile();
            this._profile.next(profile);
            this._authSucess.next(true);
          } catch (error) {
            console.error('Error loading user profile on init:', error);
          }
        }
      }

      if (this.shouldRedirectToLogin()) {
        const isLoggedIn = this._keycloackAuthService.isLoggedIn();
        if (!isLoggedIn) {
          await this.login();
        }
      }

      return initialized;

    } catch (error) {
      console.error('Error initializing Keycloak:', error);
      return false;
    }
  }

  /*Check if the current route should regirect to login */
  private shouldRedirectToLogin(): boolean {
    const currentPath = window.location.pathname;

    if (EXCLUDED_AUTH_PATTERNS.some((pattern) => pattern.test(currentPath))) {
      return false;
    }

    const routePaths = this.router.config.flatMap((r) => this.getFullPaths(r));

    console.log(`Redirect or not`, !routePaths.some((path) => (path.startsWith('/public') || path.startsWith('/landing')) &&
      currentPath.startsWith(path.split(':')[0])));

    return !routePaths.some((path) => (path.startsWith('/public') || path.startsWith('/landing')) &&
      currentPath.startsWith(path.split(':')[0]));
  }

  /**
  * Recursively gets full paths for all routes.
  * @param route The route to process.
  * @param parentPath The accumulated parent path.
  * @returns An array of full paths.
  */
  private getFullPaths(route: Route, parentPath = ''): string[] {
    const fullPath = parentPath + '/' + (route.path || '');
    if (route.children) {
      return route.children.flatMap((child) => this.getFullPaths(child, fullPath));
    }
    return [fullPath];
  }


  private setupUserProfileObservable(): void {
    // Update profile when keyclaock events happen
    this.keycloackEventsSubscription = this._keycloackAuthService.keycloakEvents$.subscribe(async (event) => {
      if (event.type === KeycloakEventTypeLegacy.OnAuthSuccess || event.type === KeycloakEventTypeLegacy.OnAuthRefreshSuccess) {
        try {
          // Redirect based on user role
          if (this.hasRole('admin')) {
            await this.router.navigate(['/admin']);
          } else if (this.hasRole('customer')) {
            await this.router.navigate(['/customer']);
          } else {
            await this.router.navigate(['/public']);
          }

          const profile = await this._keycloackAuthService.loadUserProfile();
          this._profile.next(profile);
          this._authSucess.next(true);
        } catch (error) {
          console.log('Error loading user profile:', error);
          this._authSucess.next(false);
          await this.login();
        }
      }

      if (event.type === KeycloakEventTypeLegacy.OnTokenExpired) {
        try {
          const refreshed = await this._keycloackAuthService.updateToken(30); // Refresh token if it's going to expire in 30 seconds
          if (!refreshed) {
            console.warn('Token is expired and could not be refreshed, redirecting to login.');
            await this.login();
          }
        } catch (error) {
          console.error('Error refreshing token:', error);
          await this.login();
        }
      }

      if (this._keycloackAuthService.isLoggedIn()) {
        this._keycloackAuthService
          .loadUserProfile()
          .then(async (profile) => {
            this._profile.next(profile);
            this._authSucess.next(true);
          })
          .catch(async (error) => {
            console.error('Error loading user profile:', error);
            this._authSucess.next(false);
            await this.login();
          });
      }
    });
  }

  // logs in the user by redirecting to the Keycloak login page
  public login(): Promise<void> {
    return this._keycloackAuthService.login();
  }

  // logs out the user by redirecting to the Keycloak login page
  public logout(): Promise<void> {
    return this._keycloackAuthService.logout();
  }

  /**
   * Gets the user ID from Keycloak.
   */
  public getUserId(): string {
    const tokenParsed = this._keycloackAuthService.getKeycloakInstance().tokenParsed;
    return tokenParsed?.sub || '';
  }

  /** Loads the user profile from Keycloak. */
  public async loadUserProfile(): Promise<KeycloakProfile> {
    return this._keycloackAuthService.loadUserProfile().then(profile => {
      this._profile.next(profile);
      return profile;
    });
  }

  /** Checks if the user has a specific role 
   * @param role The role to check for. */

  public hasRole(role: string): boolean {
    return this._keycloackAuthService.isUserInRole(role);
  }

  /** Checks if the user has any of the specified roles
   * @param roles The roles to check for. */
  public hasAnyRole(roles: string[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  /*Get token parsed */
  public getToken(): Promise<string> {
    return this._keycloackAuthService.getToken();
  }

  /**Get User Roles from keycloak */
  public getUserRoles(): string[] {
    return this._keycloackAuthService.getUserRoles();
  }

  /*Checks if the user is logged in*/
  public async isLoggedIn(): Promise<boolean> {
    return this._keycloackAuthService.isLoggedIn();
  }

  /**
 * Sets the authentication marker in local storage.
 * @param logout If true, removes the marker; otherwise sets it with expiration.
 */
  public setAuthMarker(logout = false): void {
    const EXPIRATION_TIME = 30 * 60 * 1000;

    if (!logout) {
      const isLoggedIn = this._keycloackAuthService.isLoggedIn();
      if (isLoggedIn) {
        const expirationTime = new Date().getTime() + EXPIRATION_TIME;
        const authData = {
          marker: 'true',
          expiration: expirationTime
        };
        localStorage.setItem(AUTH_MARKER, JSON.stringify(authData));
      } else {
        localStorage.removeItem(AUTH_MARKER);
      }
    } else {
      localStorage.removeItem(AUTH_MARKER);
    }
  }
}
