import { Injectable } from '@angular/core';
import { HateoasBaseService } from './hateoas-base.service';
import { HttpClient } from '@angular/common/http';
import { Period } from '../models/period.interface';

@Injectable({
  providedIn: 'root'
})
export class PeriodService extends HateoasBaseService<Period>{

  constructor(http: HttpClient) {
    super(http);
    this.resource = "periods";
    this.associated = [
      "group",
    ];
  }
}
