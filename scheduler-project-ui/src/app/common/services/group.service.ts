import { Injectable } from '@angular/core';
import { HateoasBaseService } from './hateoas-base.service';
import { HttpClient } from '@angular/common/http';
import { Group } from '../models/group.interface';

@Injectable({
  providedIn: 'root'
})
export class GroupService extends HateoasBaseService<Group>{

  constructor(http: HttpClient) {
    super(http);
    this.resource = "groups";
  }
}
