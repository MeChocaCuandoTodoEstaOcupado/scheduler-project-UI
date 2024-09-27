import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { DayTable } from '../../schedule/schedule.component';
import { MaterialModule } from '../../../material.module';

@Component({
  selector: 'app-schedule-table',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './schedule-table.component.html',
  styleUrl: './schedule-table.component.css'
})
export class ScheduleTableComponent implements OnChanges {
  displayedColumns = ['Hour', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  @Input({ required: true }) scheduleData: DayTable[] = [];
  dataSource: MatTableDataSource<DayTable>;

  constructor() {
    this.dataSource = new MatTableDataSource(this.scheduleData);
  }
  ngOnChanges(changes: SimpleChanges): void {
    this.dataSource.data = this.scheduleData;
    console.log(this.dataSource);
  }

}


