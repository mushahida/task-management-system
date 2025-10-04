import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: Auth,
    private router: Router
  ){}

  onSubmit(): void{
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password})
    .subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (error)=>{
        this.errorMessage = error.error.message || 'Login failed. Please try again.';
      }
    });
  }

}
