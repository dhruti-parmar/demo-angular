import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ForgotPasswordRequest } from '../models/forgot-password.model';
import { VerifyOTPRequest } from '../models/verify-otp.model';
import { ResetPasswordRequest } from '../models/reset-password.model';

const AUTH_API = environment.apiUrl + '/auth/';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  login(credentials): Observable<any> {
    return this.http.post(AUTH_API + 'signin', {
      username: credentials.username,
      password: credentials.password
    }, httpOptions);
  }

  register(user): Observable<any> {
    return this.http.post(AUTH_API + 'signup', {
      username: user.username,
      email: user.email,
      password: user.password
    }, httpOptions);
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<any> {
    return this.http.post(AUTH_API + 'forgot-password', request, httpOptions);
  }

  verifyOTP(request: VerifyOTPRequest): Observable<any> {
    return this.http.post(AUTH_API + 'verify-otp', request, httpOptions);
  }

  resetPassword(request: ResetPasswordRequest): Observable<any> {
    return this.http.post(AUTH_API + 'reset-password', request, httpOptions);
  }

  resendOTP(request: ForgotPasswordRequest): Observable<any> {
    return this.http.post(AUTH_API + 'resend-otp', request, httpOptions);
  }
}
