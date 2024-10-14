import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HateoasBaseService } from '../../common/services/hateoas-base.service';
import { Degree } from '../models/degree.interface';

@Injectable({
  providedIn: 'root'
})
export class DegreeService extends HateoasBaseService<Degree>{

  constructor(http: HttpClient) {
    super(http);
    this.resource = "degrees";
    this.associated = [
      "subjects",
    ];
  }
}
