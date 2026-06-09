import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  constructor(private router: Router) { }

  signup() {
    alert('Account created successfully');
    this.router.navigate(['/login']);
  }
}