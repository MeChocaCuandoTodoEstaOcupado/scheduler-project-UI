import { Component, Input } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { NavListItem } from '../../models/list-item.interface';

@Component({
  selector: 'app-drop-list-nav',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './drop-list-nav.component.html',
  styleUrl: './drop-list-nav.component.css'
})
export class DropListNavComponent {
  @Input({ required: true }) items!: NavListItem[];

}
