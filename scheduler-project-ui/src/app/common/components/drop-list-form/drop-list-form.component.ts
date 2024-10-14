import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ListItem, FormListItem } from '../../models/list-item.interface';
import { MaterialModule } from '../../../material.module';
import { FormsModule } from '@angular/forms';
import { MatRadioChange } from '@angular/material/radio';
import { MatCheckboxChange } from '@angular/material/checkbox';




@Component({
  selector: 'app-drop-list',
  standalone: true,
  imports: [MaterialModule, FormsModule],
  templateUrl: './drop-list-form.component.html',
  styleUrl: './drop-list-form.component.css'
})
export class DropListComponent implements OnChanges{
  checkselected: Set<string> = new Set();
  radioSelected: Set<string> = new Set();
  @Input({ required: true }) items!: ListItem[];
  @Output() radioButtonSelected = new EventEmitter<Set<string>>();
  @Output() checkButtonSelected = new EventEmitter<Set<string>>();

  constructor() {
  } 
  ngOnChanges(changes: SimpleChanges): void {
    this.items.forEach(item => {
      if (this.instanceOfSelectableList(item) && item.checked) {
        if (item.isCheckbox) {
          this.checkselected.add(item.value);
        }
        if (item.isRadioButton) {
          this.radioSelected.add(item.value);
        }
      }
    });
  }

  instanceOfSelectableList(object: any): object is FormListItem {
    return 'isRadioButton' in object;
  }

  toggleExpand(item: ListItem) {
    item.extended = !item.extended;
  }

  areChildrenRadioButton(children: ListItem[]): boolean {
    return children.some(
      child => this.instanceOfSelectableList(child) && child.isRadioButton
    );
  }

  changeCheckboxList(data: MatCheckboxChange) {
    if (data.checked && data.source.name) {
      this.checkselected.add(data.source.name);
    } else if (data.source.name) {
      this.checkselected.delete(data.source.name);
    }
    this.checkButtonSelected.emit(this.checkselected);
  }

  radioButtonChange(data: MatRadioChange) {
    let val = data.value as string;
    this.radioButtonAdd(val);
    this.radioButtonSelected.emit(this.radioSelected);
  }

  radioButtonAdd(val: string) {
    let sameGroup: string[] = [];
    this.radioSelected.forEach(r => {
      if(val.split(":")[0] == r.split(":")[0]) {
        sameGroup.push(r);
      }
    });
    sameGroup.forEach(i => this.radioSelected.delete(i));
    this.radioSelected.add(val);
  }

  getChildRadios(radios: Set<string>) {
    radios.forEach(r => this.radioButtonAdd(r));
    this.radioButtonSelected.emit(this.radioSelected);
  }

  getChildCheckbox(checkboxes: Set<string>) {
    checkboxes.forEach(c => this.checkselected.add(c));
    this.checkButtonSelected.emit(this.checkselected);
  }
}
