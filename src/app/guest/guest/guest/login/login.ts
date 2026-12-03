import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  form = {
    email: '',
    password: ''
  };

  showPassword = false;
  loading = false;
  errorMsg = '';
  successMsg = '';

  constructor(private http: HttpClient, private router: Router) { }

  onLogin() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.form.email || !this.form.password) {
      this.errorMsg = 'Email ani Password donhi bhara! 🥺';
      return;
    }

    this.loading = true;

    // Backend: POST http://localhost:5000/api/users/login
    this.http.post('http://localhost:5000/api/users/login', this.form).subscribe({
      next: (res: any) => {
        this.loading = false;
        console.log('Login Success:', res);

        if (res.success) {
          this.successMsg = 'Login Successful! 🎉 Welcome ' + res.user.name;

          // Token + User save - Backend kadun alela
          if (res.token) localStorage.setItem('token', res.token);
          if (res.user) localStorage.setItem('user', JSON.stringify(res.user));

          // Role pramane redirect - Backend madhe role: "admin" / "user"
          setTimeout(() => {
            if (res.user.role === 'admin') {
              this.router.navigate(['/admin-dashboard']);
            } else {
              this.router.navigate(['/browse-templates']);
            }
          }, 1200);

        } else {
          this.errorMsg = res.message || 'Login failed!';
        }
      },
      error: (err: any) => {
        this.loading = false;
        console.log('Login Error:', err);
        // Backend cha message: "Invalid email or password"
        this.errorMsg = err.error?.message || 'Server not running? Backend start kelay ka?';
      }
    });
  }

  // Jar user la password visarla tar - demo sathi
  forgotPassword() {
    alert('Password reset sathi admin la contact kara! 😊');
  }
}