import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Hateoas } from '../models/hateoas.interface';

@Injectable({
  providedIn: 'root'
})
export abstract class HateoasBaseService<I> {
  protected apiUrl = environment.apiUrl;
  protected resource: string = "";
  protected associated: string[] = [];

  constructor(protected http: HttpClient) { }

  public getAll() {
    return this.http.get<Hateoas<I>>(this.apiUrl + "/" + this.resource);
  }

  public getOne(id: number) {
    return this.http.get<I>(this.apiUrl + "/" + this.resource + "/" + id);
  }

  public getAssociated<J>(id: number, associated: string) {
    if (this.associated.includes(associated)) {
      let url = this.apiUrl + "/" + this.resource + "/" + id + "/" + associated;
      return this.http.get<Hateoas<J>>(url);
    } else {
      throw Error;
    }
  }
}
