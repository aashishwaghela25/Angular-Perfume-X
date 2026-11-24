import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  user: any = null;
  loading = true;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    //if user is not logged in then go to login page
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.auth.getProfile().subscribe({
      next: (res) => {
        this.user = res.user ?? res;
        this.loading = false;
      },
      error: (err) => {
        console.log('STATUS:', err.status, 'URL:', err.url, 'BODY:', err.error);
        this.loading = false;

        if (err.status === 401 || err.status === 403) {
          this.auth.logout();
          this.router.navigate(['/login']);
        } else {
          this.error = 'Could not load profile. Please try again.';
        }
      },
    });
  }

  get initials(): string {
    if (!this.user?.name) return '';
    return this.user.name
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/home']);
  }
}
