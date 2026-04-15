import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ein unbekannter Fehler ist aufgetreten';

      switch (error.status) {
        case 400:
          errorMessage = `400 Bad Request: ${error.error?.message || 'Ungültige Daten'}`;
          break;
        case 401:
          errorMessage = '401 Unauthorized: Bitte melde dich an.';
          break;
        case 403:
          errorMessage = '403 Forbidden: Du hast keine Rechte für diese Aktion.';
          break;
        case 404:
          errorMessage = '404 Not Found: Die Ressource wurde nicht gefunden.';
          break;
        case 500:
          errorMessage = '500 Server Error: Das Backend ist gerade abgeraucht.';
          break;
      }

      alert(errorMessage);
      
      console.error('HTTP Fehler Details:', error);
      return throwError(() => error);
    })
  );
};