import { Injectable } from '@angular/core';
import { HateoasBaseService } from './hateoas-base.service';
import { Teacher } from '../models/teacher.interface';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherService extends HateoasBaseService<Teacher>{

  constructor(http: HttpClient) {
    super(http);
    this.resource = "teachers";
    this.associated = [
      "groups",
    ];
  }
}
