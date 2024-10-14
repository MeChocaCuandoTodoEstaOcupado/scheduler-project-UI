import { Component } from '@angular/core';
import { ScheduleService } from '../services/schedule.service';
import { ScheduleTableComponent } from '../dumb-components/schedule-table/schedule-table.component';
import { Group } from '../../common/models/group.interface';
import { MaterialModule } from '../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { PreferenceFormDialogComponent } from '../dumb-components/preference-form-dialog/preference-form-dialog.component';
import { PreferenceForm } from '../../common/models/preference-form.interface';
import { DegreeService } from '../../common/services/degree.service';
import { ListItem, FormListItem } from '../../common/models/list-item.interface';
import { Subject } from '../../common/models/subject.interface';
import { preferenceDialogData } from '../models/preferenceDialogData.interface';
import { lastValueFrom, tap } from 'rxjs';
import { SubjectService } from '../../common/services/subject.service';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [ScheduleTableComponent, MaterialModule],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.css'
})
export class ScheduleComponent {
  schedule: any;
  preferences: PreferenceForm | undefined;
  offerData: ListItem[] | undefined;
  loading: boolean = false;
  constructor(
    public scheduleService: ScheduleService,
    public degreeService: DegreeService,
    public subjectService: SubjectService,
    public dialog: MatDialog) {
    this.preferences = {
      subjects: [1, 2, 3, 4, 5],
      numberOfSubjects: 5,
      prioritizeIssue: 'INTERSECTIONS',
    } as PreferenceForm
  }

  public generateSchedule(): void {
    this.loading = true;
    this.scheduleService.generateRecomendation(this.preferences)
      .subscribe({
        next: schdl => { this.loading = false; this.formatSchedule(schdl); },
        complete: () => this.loading = false
      });
  }

  public async collectOffer() {
    // refactor this shit please, into the services
    return await lastValueFrom(this.degreeService.getAll().pipe(tap(degreeHL => {
      if (degreeHL._embedded) {
        let degrees = degreeHL._embedded["degrees"].map((d): ListItem => {
          let res = {
            subItems:[],
            label:d.name,
            value:d.id.toString(),
            extended:false,
            isCheckbox:false,
            isRadioButton:false
          } as FormListItem
          this.degreeService.getAssociated<Subject>(d.id,"subjects").subscribe(subjsHL => {
            if (subjsHL._embedded) {
              let subjs = subjsHL._embedded["subjects"].map(s => {
                let sbjRes = {
                  subItems:[],
                  label:s.name,
                  value:s.id.toString(),
                  extended:false,
                  isCheckbox:true,
                  isRadioButton:false,
                  checked: this.preferences?.subjects.includes(s.id)
                } as FormListItem
                this.subjectService.getAssociated<Group>(s.id,"groups").subscribe(groupHL => {
                  if (groupHL._embedded) {
                    let groups = groupHL._embedded["groups"].map(g => {
                      let groupRes = {
                        subItems:[],
                        label:g.number + (g.teacher ? g.teacher.name : ""),
                        value:`${s.id}:${g.id}`,
                        extended:false,
                        isRadioButton:true,
                        checked: this.preferences?.prioritizedGroups?.some(gr => gr.groupId == g.id && s.id == gr.subjectId)
                      } as FormListItem
                      return groupRes;
                    })
                    sbjRes.subItems = groups;
                  }
                });
                return sbjRes;
              })
              res.subItems = subjs;
            }
          });
          return res;
        });
        this.offerData = degrees;
      }
    })));
  }

  public async openDialog() {
    await this.collectOffer().then(r => {
      const dialogRef = this.dialog.open(PreferenceFormDialogComponent, {
        width: '600px',
        data: { offer: this.offerData, preferences: this.preferences } as preferenceDialogData
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result != undefined) {
          this.preferences = result;
          this.generateSchedule();
        }
      });
    });

  }

  private formatSchedule(groups: Group[]): void {
    // TODO no no this disgusting, this changes when UI for picking options is done.
    let schedule: DayTable[] = [
      { hour: '6:45-8:15', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '8:15-9:45', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '9:45-11:15', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '11:15-12:45', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '12:45-14:15', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '14:15-15:45', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '15:45-17:15', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '17:15-18:45', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '18:45-20:15', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
      { hour: '20:15-21:45', monday: '', tuesday: '', wednesday: '', thursday: '', friday: '', saturday: '' },
    ];
    for (let group of groups) {
      for (let period of group.periods) {
        let index = -1;
        switch (period.startTime) {
          case '06:45:00':
            index = 0;
            break;
          case '08:15:00':
            index = 1;
            break;
          case '09:45:00':
            index = 2;
            break;
          case '11:15:00':
            index = 3;
            break;
          case '12:45:00':
            index = 4;
            break;
          case '14:15:00':
            index = 5;
            break;
          case '15:45:00':
            index = 6;
            break;
          case '17:15:00':
            index = 7;
            break;
          case '18:45:00':
            index = 8;
            break;
          case '20:15:00':
            index = 9;
            break;
          default:
            break;
        }
        if (index > -1) {
          let day = period.day.toLowerCase() as keyof typeof schedule[0];
          schedule[index][day] = group.subject.name;
        }
      }
    }
    this.schedule = schedule;
  }
}

export interface DayTable {
  hour: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
}
