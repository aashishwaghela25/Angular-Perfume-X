import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  showLoginPopup = false;
  private popupShow = false;
  private popupTimer: any;

  constructor(
    private router: Router,
  ) {}

  ngOnInit(): void {

    this.popupShow = !!sessionStorage.getItem('loginPopupShow');
    if (!this.isLoggedIn() && !this.popupShow) {
      this.popupTimer = setTimeout(() => this.openPopup(), 20 * 1000);
    }
  }

  private isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  private openPopup(): void {
    if (this.isLoggedIn() || this.popupShow) return;

    this.showLoginPopup = true;
    this.popupShow = true;
    sessionStorage.setItem('loginPopupShown', 'true');
    clearTimeout(this.popupTimer);
  }

  @HostListener('document:click')
  onAnyClick(): void {
    this.openPopup();
  }

  goToLogin(): void {
    this.showLoginPopup = false;
    this.router.navigate(['/login']);
  }

  closePopup(): void {
    this.showLoginPopup = false;
  }

  ngOnDestroy(): void {
    clearTimeout(this.popupTimer);
  }
}
