import { Component, OnInit } from '@angular/core';
import { AuthService } from '../_services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ResetPasswordRequest } from '../models/reset-password.model';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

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

    const request: ResetPasswordRequest = {
      email: this.email,
      newPassword: this.form.password
    };

    this.authService.resetPassword(request).subscribe(
      data => {
        this.isSuccessful = true;
        this.loading = false;
        // Redirect to login page after successful password reset
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      err => {
        this.errorMessage = err.error.message;
        this.isFailed = true;
        this.loading = false;
      }
    );
  }
}
