import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withRouterConfig, withPreloading, PreloadAllModules } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { CookieService } from 'ngx-cookie-service';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { authTokenInterceptor, loggingInterceptor } from './services/auth.interceptor';

import { routes, routerOptions } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
               provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)
             , provideRouter ( routes
                            , withPreloading ( PreloadAllModules )
                            , withRouterConfig ( routerOptions )
                            )
             , provideHttpClient(withInterceptors([authTokenInterceptor, loggingInterceptor]))
             , CookieService
             , provideAnimationsAsync()
             ]
};
