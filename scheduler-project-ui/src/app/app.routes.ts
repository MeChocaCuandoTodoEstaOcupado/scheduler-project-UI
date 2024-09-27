import { Routes } from '@angular/router';
import { isLoggedIn } from './auth/guards/is-logged-in.guard';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'auth',
        loadChildren: () =>
          import('./auth/auth.routes')
            .then(m => m.authRoutes)
      },
      {
        path: 'schedule',
        canMatch: [isLoggedIn()],
        loadChildren: () =>
          import('./schedule/schedule.routes')
            .then(m => m.scheduleRoutes)
      },
      {
        path: '**',
        redirectTo: '/auth/login'
      },
    ]
  }
];
