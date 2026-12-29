import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { errorInterceptor } from './Core/Interceptors/error.interceptor';
import { headerInterceptor } from './Core/Interceptors/header.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch(),withInterceptors([headerInterceptor,errorInterceptor])),
    provideToastr({
      positionClass: 'toast-top-right',
      closeButton: true,
      progressBar: true,
    }),
  ],
};
