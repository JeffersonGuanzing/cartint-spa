import { inject, Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, startWith, Subscription } from 'rxjs';
import { KeycloakProfile } from 'keycloak-js';
import { Route, Router } from '@angular/router';
import {
  KeycloakOptions,
  KeycloakService,
  KeycloakEventTypeLegacy,
} from 'keycloak-angular';
import { keycloakConfig } from './keycloak.config';
import {
  EXCLUDED_AUTH_PATTERNS,
  AUTH_MARKER,
} from '../constant/cartint.constant';

@Injectable({
  providedIn: 'root',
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

  constructor() {}

  public ngOnDestroy(): void {
    if (this.keycloackEventsSubscription) {
      this.keycloackEventsSubscription.unsubscribe();
    }
  }

  // Safe return URL handling - only allow internal booking-related paths
  private readonly SAFE_RETURN_PATTERNS: RegExp[] = [
    /^\/book(\?.*)?$/,
    /^\/customer(\/.*)?$/,
    /^\/public(\/.*)?$/,
  ];

  private isSafeReturnUrl(url: string | null | undefined): boolean {
    if (!url) return false;
    if (/^https?:\/\//i.test(url) || url.startsWith('//')) return false;
    if (!url.startsWith('/')) return false;
    if (url.includes('://') || url.includes('\\')) return false;
    const clean = url.split('#')[0].split('?')[0] || url;
    // Allow only booking and customer routes explicitly; reject arbitrary external
    return this.SAFE_RETURN_PATTERNS.some((p) => p.test(url)) ||
           url === '/book' ||
           url.startsWith('/book?resume=true') ||
           url.startsWith('/customer');
  }

  public setAuthReturnUrl(url: string): void {
    if (!this.isSafeReturnUrl(url)) {
      console.warn('Blocked unsafe auth return URL', url);
      return;
    }
    try { sessionStorage.setItem('authReturnUrl', url); } catch {}
  }

  public getAuthReturnUrl(): string | null {
    try {
      const v = sessionStorage.getItem('authReturnUrl');
      if (v && this.isSafeReturnUrl(v)) return v;
      if (v) sessionStorage.removeItem('authReturnUrl');
      return null;
    } catch { return null; }
  }

  public consumeAuthReturnUrl(): string | null {
    const v = this.getAuthReturnUrl();
    if (v) { try { sessionStorage.removeItem('authReturnUrl'); } catch {} }
    return v;
  }

  public loginWithReturnUrl(returnUrl: string): Promise<void> {
    const safe = this.isSafeReturnUrl(returnUrl) ? returnUrl : '/book?resume=true';
    this.setAuthReturnUrl(safe);
    const redirectUri = window.location.origin + safe;
    return this._keycloackAuthService.login({ redirectUri } as any);
  }

  public registerWithReturnUrl(returnUrl: string): Promise<void> {
    const safe = this.isSafeReturnUrl(returnUrl) ? returnUrl : '/book?resume=true';
    this.setAuthReturnUrl(safe);
    const redirectUri = window.location.origin + safe;
    return this._keycloackAuthService.login({ redirectUri, action: 'register' } as any);
  }

  /* Initializes the Keycloak authentication service. */
  public async init(): Promise<boolean> {
    const options: KeycloakOptions = {
      config: keycloakConfig,
      initOptions: {
        onLoad: 'check-sso',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        flow: 'standard',
        silentCheckSsoRedirectUri: window.location.origin + '/assets/files/silent-check-sso.html',
        silentCheckSsoFallback: false,
      },
      enableBearerInterceptor: true,
      bearerPrefix: 'Bearer',
      bearerExcludedUrls: [],
    };

    try {
      const initialized = await this._keycloackAuthService.init(options);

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

    console.log(
      `Redirect or not`,
      !routePaths.some(
        (path) =>
          (path.startsWith('/public') || path.startsWith('/landing')) &&
          currentPath.startsWith(path.split(':')[0]),
      ),
    );

    return !routePaths.some(
      (path) =>
        (path.startsWith('/public') || path.startsWith('/landing')) &&
        currentPath.startsWith(path.split(':')[0]),
    );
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
      return route.children.flatMap((child) =>
        this.getFullPaths(child, fullPath),
      );
    }
    return [fullPath];
  }

  private setupUserProfileObservable(): void {
    // Update profile when keyclaock events happen
    this.keycloackEventsSubscription =
      this._keycloackAuthService.keycloakEvents$.subscribe(async (event) => {
        if (
          event.type === KeycloakEventTypeLegacy.OnAuthSuccess ||
          event.type === KeycloakEventTypeLegacy.OnAuthRefreshSuccess
        ) {
          try {
            const pendingReturn = this.consumeAuthReturnUrl();
            if (pendingReturn && this.isSafeReturnUrl(pendingReturn)) {
              await this.router.navigateByUrl(pendingReturn);
            } else {
              // Respect current booking flow: do not force redirect away from /book?resume
              const currentUrl = this.router.url;
              if (currentUrl.startsWith('/book')) {
                // stay on booking flow - let BookingStateService restore
              } else if (this.hasRole('admin')) {
                await this.router.navigate(['/admin']);
              } else if (this.hasRole('customer')) {
                const hasPendingBooking = !!sessionStorage.getItem('pendingBooking');
                if (!hasPendingBooking) {
                  await this.router.navigate(['/customer']);
                }
              } else if (await this.isLoggedIn()) {
                // Fallback: any authenticated user not identified as admin -> allow customer portal
                // This ensures "I should be able to go to customer portal, if the customer is logged in"
                const hasPendingBooking = !!sessionStorage.getItem('pendingBooking');
                if (!hasPendingBooking && !currentUrl.startsWith('/customer') && !currentUrl.startsWith('/admin')) {
                  await this.router.navigate(['/customer']);
                }
              } else {
                await this.router.navigate(['/public']);
              }
            }

            const profile = await this._keycloackAuthService.loadUserProfile();
            this._profile.next(profile);
            this._authSucess.next(true);
          } catch (error) {
            console.log('Error loading user profile:', error);
            this._authSucess.next(false);
          }
        }

        if (event.type === KeycloakEventTypeLegacy.OnTokenExpired) {
          try {
            const refreshed = await this._keycloackAuthService.updateToken(30); // Refresh token if it's going to expire in 30 seconds
            if (!refreshed) {
              console.warn(
                'Token is expired and could not be refreshed, redirecting to login.',
              );
              await this.login();
            }
          } catch (error) {
            console.error('Error refreshing token:', error);
            await this.login();
          }
        }

        // Keep profile in sync when already logged in, but don't force login on transient failure
        if (this._keycloackAuthService.isLoggedIn()) {
          this._keycloackAuthService
            .loadUserProfile()
            .then(async (profile) => {
              this._profile.next(profile);
              this._authSucess.next(true);
            })
            .catch((error) => {
              console.error('Error loading user profile:', error);
              this._authSucess.next(false);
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
    const tokenParsed =
      this._keycloackAuthService.getKeycloakInstance().tokenParsed;
    return tokenParsed?.sub || '';
  }

  /** Loads the user profile from Keycloak. */
  public async loadUserProfile(): Promise<KeycloakProfile> {
    return this._keycloackAuthService.loadUserProfile().then((profile) => {
      this._profile.next(profile);
      return profile;
    });
  }

  /** Checks if the user has a specific role
   * @param role The role to check for. */

  public hasRole(role: string): boolean {
    const normalized = role?.toLowerCase?.() ?? role;
    // First try keycloak-angular helper (covers most configs)
    try {
      if (this._keycloackAuthService.isUserInRole(role)) return true;
      if (this._keycloackAuthService.isUserInRole(normalized)) return true;
    } catch {}
    // Fallback: inspect token directly (handles master realm vs client roles, case mismatches, groups)
    try {
      const token: any = this._keycloackAuthService.getKeycloakInstance()?.tokenParsed;
      if (!token) return false;
      const realmRoles: string[] = token.realm_access?.roles ?? [];
      const resourceRoles: string[] = token.resource_access?.[keycloakConfig.clientId]?.roles ?? [];
      // Also check all resource_access entries
      const allResourceRoles: string[] = Object.values(token.resource_access ?? {}).flatMap((v: any) => v?.roles ?? []);
      const topRoles: string[] = Array.isArray(token.roles) ? token.roles : Array.isArray(token.role) ? token.role : [];
      const groups: string[] = Array.isArray(token.groups) ? token.groups : [];
      const all = [...realmRoles, ...resourceRoles, ...allResourceRoles, ...topRoles, ...groups];
      const lowerAll = all.map((r) => String(r).toLowerCase());
      if (lowerAll.includes(normalized)) return true;
      // Also allow partial group match like "/customer" or "customer"
      if (lowerAll.some((r) => r.includes(normalized) || normalized.includes(r))) return true;
      // Finally check via getUserRoles helper (already lowercased)
      const helperRoles = this.getUserRoles().map((r) => r.toLowerCase());
      if (helperRoles.includes(normalized)) return true;
    } catch {}
    return false;
  }

  /** Checks if the user has any of the specified roles
   * @param roles The roles to check for. */
  public hasAnyRole(roles: string[]): boolean {
    if (!roles || roles.length === 0) return true;
    return roles.some((role) => this.hasRole(role));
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
          expiration: expirationTime,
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
