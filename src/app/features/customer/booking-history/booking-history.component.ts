import { Component, OnInit } from '@angular/core';
import { KeycloakAuthService } from '../../../core/auth/keycloak-auth.service';
@Component({
  selector: 'app-booking-history',
  imports: [],
  templateUrl: './booking-history.component.html',
  styleUrl: './booking-history.component.scss',
})
export class BookingHistoryComponent implements OnInit {
  constructor(private _keycloakAuthService: KeycloakAuthService) {}

  userId: string = '';

  ngOnInit(): void {
    this.userId = this._keycloakAuthService.getUserId();
  }
}
