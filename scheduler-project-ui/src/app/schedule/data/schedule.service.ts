import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {
  readonly schURL = "http://127.0.0.1:8080/groups/exec/generateRecommendation";
  constructor(private http: HttpClient) { }

  public generateRecomendation(a: any) {
    return this.http.post<any>(this.schURL, a);
  }
}
