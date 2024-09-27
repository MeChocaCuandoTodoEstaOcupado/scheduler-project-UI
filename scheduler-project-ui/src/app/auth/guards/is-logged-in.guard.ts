import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../services/auth.service';


export function isLoggedIn(): Function {
  return () =>
    inject(AuthService).isLoggedIn$.pipe(
      map((isLoggedIn) => isLoggedIn || inject(Router).createUrlTree(['/auth/login']))
    );
}