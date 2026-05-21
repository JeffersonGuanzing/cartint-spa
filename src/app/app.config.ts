import {
  ApplicationConfig,
  importProvidersFrom,
  inject,
  provideAppInitializer,
  provideZoneChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { HttpLink } from 'apollo-angular/http';
import { routes } from './app.routes';
import { Apollo, APOLLO_OPTIONS } from 'apollo-angular';
import { ApolloClientOptions, InMemoryCache } from '@apollo/client/core';
import { environment } from '../environments/environment-staging';
import { BrowserModule, provideClientHydration, withNoHttpTransferCache } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideToastr } from 'ngx-toastr';
import { ngxUiLoaderInterceptor } from './core/class/ngx-ui-loader.interceptor';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { ngxUiLoaderConfig } from './core/configs/ngx-ui-loader.config';
import { KeycloakAuthService } from './core/auth/keycloak-auth.service';
import { AuthInitService } from './core/auth/auth-init.service';
import { AUTH_MARKER } from './core/constant/cartint.constant';
import { authInterceptor } from './core/auth/auth-interceptor';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { KeycloakService, provideKeycloak } from 'keycloak-angular';
import { AuthLinkService } from './core/auth/auth-link.service';
import { apolloOptionsFactory } from './core/configs/apollo.config';
import { CacheInterceptor } from './core/configs/cache-interceptor';


function initializeKeycloak(): Promise<boolean> {
  const keycloakService = inject(KeycloakAuthService);
  return keycloakService.init();
}


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([ngxUiLoaderInterceptor, authInterceptor]), withInterceptorsFromDi()),
    importProvidersFrom(BrowserAnimationsModule),
    importProvidersFrom(NgxUiLoaderModule.forRoot(ngxUiLoaderConfig)),
    provideAnimationsAsync(),
    provideToastr(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.dark-mode' // Only apply dark mode when this class is present
        }
      }
    }),
    KeycloakService,
    Apollo,
    BrowserModule,
    MessageService,
    ConfirmationService,
    KeycloakAuthService,
    AuthLinkService,
    DialogService,
    {
      provide: APOLLO_OPTIONS,
      useFactory: apolloOptionsFactory,
      deps: [HttpLink, AuthLinkService]
    },
    { provide: HTTP_INTERCEPTORS, useClass: CacheInterceptor, multi: true },
    // {
    //   provide: ApiConfiguration,
    //   useFactory: () => {
    //     const config = new ApiConfiguration();
    //     config.rootUrl = environment.DEV ? environment.API_URL_DEV : environment.API_URL;
    //     return config;
    //   }
    // },
    provideAppInitializer(initializeKeycloak)
  ]
};