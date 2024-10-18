import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MaterialModule } from '../../material.module';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, EMPTY, finalize, tap } from 'rxjs';
import { SignUpCredentials } from '../models';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [RouterLink, CommonModule, MatCardModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent {

  processingRequest = false;
  pwdHide = true;

  loginFormGroup = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
    password: new FormControl('', [
      Validators.required,
    ]),
    rePassword: new FormControl('', [
      Validators.required,
    ]),
  }, {
    validators: confirmValidator
  });

  constructor(
    public authService: AuthService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
  }

  signUp() {
    this.processingRequest = true;

    this.authService
      .signUp({ ...this.loginFormGroup.value, role: "STUDENT" } as SignUpCredentials)
      .pipe(
        tap(() => this.router.navigateByUrl('/auth/login')),
        finalize(() => (this.processingRequest = false)),
        catchError((error: HttpErrorResponse) => {
          if (error.status) {
            this.handleUnauthorized();
            return EMPTY;
          }
          throw error;
        })
      )
      .subscribe();
  }

  handleUnauthorized() {
    this.loginFormGroup.setErrors({ invalidCredentials: true });
    this.cdr.markForCheck();
  }

}


export const confirmValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password');
  const rePassword = control.get('rePassword');
  return password && rePassword && password.value !== rePassword.value ? { different: true } : null;
};
