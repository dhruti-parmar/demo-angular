import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../_services/user.service';
import { TokenStorageService } from '../_services/token-storage.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  content: string;

  constructor(private userService: UserService, private router: Router, private tokenStorage: TokenStorageService) { }

  ngOnInit(): void {
    // If user is logged in, redirect to tutorials
    if (this.tokenStorage.getToken()) {
      this.router.navigate(['/tutorials']);
      return;
    }
    
    this.userService.getPublicContent().subscribe(
      data => {
        this.content = data;
      },
      err => {
        this.content = JSON.parse(err.error).message;
      }
    );
  }

}
