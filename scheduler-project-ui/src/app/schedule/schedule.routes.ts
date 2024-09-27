import { Routes } from "@angular/router";
import { ScheduleComponent } from "./schedule/schedule.component";
import { hasRole } from "../auth/guards/has-role.guard";

export const scheduleRoutes: Routes = [
  {
    path: '',
    component: ScheduleComponent,
    canActivate: [hasRole(['ADMIN', 'STUDENT'])],
    canMatch: [hasRole(['ADMIN', 'STUDENT'])],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'schedule'
      }
    ]
  }
]
