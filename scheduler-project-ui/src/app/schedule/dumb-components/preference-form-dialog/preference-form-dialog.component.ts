import { Component, Inject } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DropListComponent } from "../../../common/components/drop-list-form/drop-list-form.component";
import { ListItem, FormListItem } from '../../../common/models/list-item.interface';
import { preferenceDialogData } from '../../models/preferenceDialogData.interface';
import { PreferenceForm, prioritizedGroups } from '../../../common/models/preference-form.interface';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';

@Component({
  selector: 'app-preference-form-dialog',
  standalone: true,
  imports: [MaterialModule, DropListComponent, ReactiveFormsModule],
  templateUrl: './preference-form-dialog.component.html',
  styleUrl: './preference-form-dialog.component.css'
})
export class PreferenceFormDialogComponent {
  offer: ListItem[];
  groups: Set<string> | undefined;
  subjects: Set<string> = new Set();
  preferencesFormGroup: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<PreferenceFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: preferenceDialogData) {
      this.offer = data.offer;
      if(data.preferences) {
        this.preferencesFormGroup = new FormGroup({
          numberOfSubjects: new FormControl(data.preferences.numberOfSubjects, [
            Validators.required,
          ]),
          prioritizeIssue: new FormControl(data.preferences.prioritizeIssue, [
            Validators.required,
          ]),
          subjects: this.generateSubjectsForm(data.preferences.subjects),
          prioritizedGroups: this.generateGroupsForm(data.preferences.prioritizedGroups)
        });
      } else {
        this.preferencesFormGroup = new FormGroup({
          numberOfSubjects: new FormControl(1, [
            Validators.required,
          ]),
          prioritizeIssue: new FormControl("INTERSECTIONS", [
            Validators.required,
          ]),
          subjects: new FormArray<FormControl<number | null>>([]),
          prioritizedGroups: new FormArray<FormGroup>([])
        });
      }
  }

  private generateGroupsForm(groups: Iterable<prioritizedGroups> | undefined) {
    if (groups) {
      return new FormArray(Array.from(groups, (v) => {
        return new FormGroup({
          groupId: new FormControl<number>(v.groupId),
          subjectId: new FormControl<number>(v.subjectId),
          level: new FormControl<string>(v.level),
        });
      }));
    } else {
      return new FormArray<FormGroup>([]);
    }
  }

  private generateSubjectsForm(subjects: Iterable<number>) {
    if (subjects) {
      return new FormArray<FormControl<number | null>>(Array.from(subjects,
        (v) => (new FormControl<number>(Number(v)))));
    } else {
      return new FormArray<FormControl<number | null>>([]);
    }
  }

  onRadioUpdate(e: Set<string>) {
    this.groups = e;
    let fArray = new FormArray(Array.from(this.groups, (v) => {
      return new FormGroup({
        groupId: new FormControl<number>(Number(v.split(':')[1])),
        subjectId: new FormControl<number>(Number(v.split(':')[0])),
        level: new FormControl<string>("REQUIRED"),
      });
    }));
    this.preferencesFormGroup.setControl("prioritizedGroups", fArray);
  }

  onCheckBoxUpdate(e: Set<string>) {
    this.subjects = e;
    let fArray = new FormArray(Array.from(this.subjects, (v) => (new FormControl<number>(Number(v)))));
    this.preferencesFormGroup.setControl("subjects", fArray);
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
