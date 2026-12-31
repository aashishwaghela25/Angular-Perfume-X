import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  showPassword = false;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authservice: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });

    // already logged in -> no need to see the login page
    if (this.authservice.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  //login submit
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched(); // show validation errors
      alert('Email And Password Fields are Required.')
      return;
    }

    this.loading = true;
    this.error = '';

    const loginData = {
      email: this.loginForm.value.email.trim().toLowerCase(),
      password: this.loginForm.value.password,
    };
    
    this.authservice.login(loginData).subscribe({
      next: (res) => {
        this.loading = false;
        const userName = res.user.name;
        alert(`Login Successfully! Welcome To PerfumeX, ${userName}`);
        this.router.navigate(['/home']);
        console.log('Login Successfully');
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Login Failed! Please Try Again.';
        alert(this.error);
      },
    });
    this.loginForm.reset();
  }
}
