import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura'
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { errorInterceptor } from './error.interceptor';
import { GlobalErrorHandler } from './global-error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
        providePrimeNG({ 
            theme: {
                preset: Aura,
                options: {
                  darkModeSelector: '.app-dark'
                }
            }
        }),
        provideHttpClient(withInterceptors([errorInterceptor])), // Interceptor aktivieren
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
};
