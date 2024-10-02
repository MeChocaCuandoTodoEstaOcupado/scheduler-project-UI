import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, ignoreElements, map, Observable, tap } from 'rxjs';
import { LoginCredentials } from '../models';
import { User, UserWithToken } from '../models/user.interface';

const USER_LOCAL_STORAGE_KEY = 'userData';
const URL = "http://127.0.0.1:8080/auth/login";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user = new BehaviorSubject<UserWithToken | null>(null);
  user$ = this.user.asObservable();
  isLoggedIn$: Observable<boolean> = this.user$.pipe(map(Boolean));

  constructor(private httpClient: HttpClient, private router: Router) {
    this.loadUserFromLocalStorage();
  }

  login(credentials: LoginCredentials): Observable<never> {
    return this.httpClient.post<any>(URL, credentials).pipe(
      tap((userToken) => {
        this.saveTokenToLocalStore(userToken.token)
      }),
      tap((userToken) => this.pushNewUser(userToken.token)),
      tap(() => this.redirectByRole()),
      ignoreElements()
    );
  }

  logout(): void {
    this.removeUserFromLocalStorage();
    this.user.next(null);
    this.router.navigateByUrl('/auth/login');
  }

  private redirectByRole(): void {
    this.router.navigateByUrl('/schedule');
  }

  private pushNewUser(token: any) {
    this.user.next(this.decodeToken(token));
  }

  private decodeToken(userToken: string): UserWithToken {
    const userInfo = JSON.parse(window.atob(userToken.split('.')[1]));
    return { email: userInfo.e, role: userInfo.au[0] , token: userToken };
  }

  private loadUserFromLocalStorage(): void {
    const userFromLocal = localStorage.getItem(USER_LOCAL_STORAGE_KEY);

    userFromLocal && this.pushNewUser(userFromLocal);
  }

  private saveTokenToLocalStore(userToken: string): void {
    localStorage.setItem(USER_LOCAL_STORAGE_KEY, userToken);
  }

  private removeUserFromLocalStorage(): void {
    localStorage.removeItem(USER_LOCAL_STORAGE_KEY);
  }
}
