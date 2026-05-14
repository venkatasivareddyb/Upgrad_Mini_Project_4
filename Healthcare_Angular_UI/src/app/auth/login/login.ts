import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  @Output() success = new EventEmitter<string>();

  credentials = {
    email: '',
    password: ''
  };

  constructor(private http: HttpClient) {}

  login() {
    this.http.post<any>('https://localhost:5000/auth/login', this.credentials)
      .subscribe({
        next: (res) => {
          this.success.emit(`Login successful! Welcome, ${res.role}.`);
        },
        error: (err) => {
          let errorMessage = 'Login failed. Please check your credentials.';
          
          // Handle different error types
          if (err.error instanceof ProgressEvent) {
            // Network error
            errorMessage = 'Network error. Please check your connection and ensure the server is running.';
          } else if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          } else if (err.message) {
            errorMessage = err.message;
          }
          
          alert(errorMessage);
        }
      });
  }
}
