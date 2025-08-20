import { Component, OnInit } from '@angular/core';
import { AuthService } from '../_services/auth.service';
import { Router } from '@angular/router';
import { ForgotPasswordRequest } from '../models/forgot-password.model';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  form: any = {};
  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.loading = true;
    this.isSuccessful = false;
    this.isSignUpFailed = false;
    this.errorMessage = '';

    const request: ForgotPasswordRequest = {
      email: this.form.email
    };

    this.authService.forgotPassword(request).subscribe(
      data => {
        this.isSuccessful = true;
        this.loading = false;
        // Navigate to verify OTP page with email
        this.router.navigate(['/verify-otp'], { queryParams: { email: this.form.email } });
      },
      err => {
        this.errorMessage = err.error.message;
        this.isSignUpFailed = true;
        this.loading = false;
      }
    );
  }
}
