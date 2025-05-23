import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { CookieService } from 'ngx-cookie-service';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { authTokenInterceptor, loggingInterceptor } from './services/auth.interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
               provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)
             , provideRouter(routes)
             , provideHttpClient(withInterceptors([authTokenInterceptor, loggingInterceptor]))
             , CookieService
             , provideAnimationsAsync(), provideAnimationsAsync(), provideAnimationsAsync()
             ]
};
