import { inject, Injectable } from '@angular/core';
import { KeycloakAuthService } from './keycloak-auth.service';
import { filter, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthInitService {
  private userLoggedInSource = new Subject<void>();
  public userLoggedIn$ = this.userLoggedInSource.asObservable();

  private readonly _keycloak = inject(KeycloakAuthService);

  constructor() {
    this._keycloak.authSucess$
      .pipe(filter((success) => success))
      .subscribe(() => {
        this.emitUserLoggedIn();
      });
  }

  /**
   * Emits an event when the user is logged in.
   */
  public emitUserLoggedIn(): void {
    this.userLoggedInSource.next();
  }
}