import { Injectable } from '@angular/core';
import { HateoasBaseService } from './hateoas-base.service';
import { HttpClient } from '@angular/common/http';
import { Subject } from '../models/subject.interface';

@Injectable({
  providedIn: 'root'
})
export class SubjectService extends HateoasBaseService<Subject>{

  constructor(http: HttpClient) {
    super(http);
    this.resource = "subjects";
    this.associated = [
      "groups",
    ];
  }
}
