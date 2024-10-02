import { Component } from '@angular/core';
import { ScheduleService } from '../services/schedule.service';
import { ScheduleTableComponent } from '../components/schedule-table/schedule-table.component';
import { Group } from '../../common/models/group.interface';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [ScheduleTableComponent, MaterialModule],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.css'
})
export class ScheduleComponent {
  schedule: any;
  constructor(scheduleService: ScheduleService) {
    scheduleService.generateRecomendation({ "subjects": [1, 2, 3, 4, 5] })
      .subscribe(schdl => { this.formatSchedule(schdl); });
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
    console.log(groups);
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


