import { inject } from '@angular/core';
import {
  HttpEvent,
  HttpRequest,
  HttpHandlerFn,
} from '@angular/common/http';
import { first, Observable, switchMap } from 'rxjs';
import { AuthService } from '../services/auth.service';

export function authTokenInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  let authService = inject(AuthService);
  return authService.isLoggedIn$.pipe(
    first(),
    switchMap((isLoggedIn) => {
      if (isLoggedIn === false) {
        return next(req);
      }
      return authService.user$.pipe(
        first(Boolean),
        switchMap(({ token }) => {
          const headers = req.headers.append(
            'Authorization',
            `Bearer ${token}`
          );
          return next(req.clone({ headers }));
        })
      );
    })
  );
}
