import { inject } from '@angular/core';
import { map, tap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Role } from '../models';

export function hasRole(allowedRoles: Role[]): Function {
  return () =>
    inject(AuthService).user$.pipe(
      map((user) => Boolean(user && allowedRoles.includes(user.role))),
      tap((hasRole) => hasRole === false && console.log('Access Denied'))
    );
}
