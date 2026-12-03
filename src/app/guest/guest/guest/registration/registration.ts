import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class Register {
  registerForm: FormGroup;
  errorMsg: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  toggleBothPasswords() {
    this.showPassword = !this.showPassword;
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onRegister() {
    this.errorMsg = '';
    if (this.registerForm.invalid) {
      this.errorMsg = 'Please fill all fields correctly!';
      return;
    }
    if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
      this.errorMsg = 'Password and Confirm Password do not match!';
      return;
    }

    const data = {
      name: this.registerForm.value.name,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password
    };

    // BACKEND CONNECT
    this.http.post('http://localhost:5000/api/users/register', data).subscribe({
      next: (res: any) => {
        alert('Registration Successful! Please Login Now');
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Registration Failed';
      }
    });
  }
}