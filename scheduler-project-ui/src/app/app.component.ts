import { Component } from '@angular/core';
import { SidemenuComponent } from './menu/side-menu/side-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidemenuComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'scheduler-project-ui';
}
