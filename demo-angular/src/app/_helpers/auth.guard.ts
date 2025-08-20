import { Injectable } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { TokenStorageService } from '../_services/token-storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private tokenStorage: TokenStorageService) {}

  canActivate(): boolean {
    if (this.tokenStorage.getToken()) {
      return true;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
