import { Component } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/services/auth.service';
import { ShowForRolesDirective } from '../../auth/directives/show-for-roles.directive';

@Component({
  selector: 'app-sidemenu',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MaterialModule, CommonModule, ShowForRolesDirective],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SidemenuComponent {
  constructor(public auth: AuthService) {
  }
}
