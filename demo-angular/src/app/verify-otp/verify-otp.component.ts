import { Component, OnInit } from '@angular/core';
import { AuthService } from '../_services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { VerifyOTPRequest } from '../models/verify-otp.model';

@Component({
  selector: 'app-verify-otp',
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.css']
})
export class VerifyOTPComponent implements OnInit {

  form: any = {};
  isSuccessful = false;
  isFailed = false;
  errorMessage = '';
  loading = false;
  email: string;

  constructor(
    private authService: AuthService, 
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Get email from query parameters
    this.route.queryParams.subscribe(params => {
      this.email = params['email'];
      if (!this.email) {
        this.router.navigate(['/forgot-password']);
      }
    });
  }

  onSubmit(): void {
    this.loading = true;
    this.isSuccessful = false;
    this.isFailed = false;
    this.errorMessage = '';

    const request: VerifyOTPRequest = {
      email: this.email,
      otp: this.form.otp
    };

    this.authService.verifyOTP(request).subscribe(
      data => {
        this.isSuccessful = true;
        this.loading = false;
        // Navigate to reset password page with email
        this.router.navigate(['/reset-password'], { queryParams: { email: this.email } });
      },
      err => {
        this.errorMessage = err.error.message;
        this.isFailed = true;
        this.loading = false;
      }
    );
  }

  resendOTP(): void {
    this.loading = true;
    this.isFailed = false;
    this.errorMessage = '';

    this.authService.resendOTP({ email: this.email }).subscribe(
      data => {
        this.loading = false;
        // Show success message
        this.isSuccessful = true;
        setTimeout(() => {
          this.isSuccessful = false;
        }, 3000);
      },
      err => {
        this.errorMessage = err.error.message;
        this.isFailed = true;
        this.loading = false;
      }
    );
  }
}
