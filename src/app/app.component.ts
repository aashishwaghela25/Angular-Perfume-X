import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'perfumeX';

  showTopBtn = false;

  ngOnInit(): void {
    window.addEventListener('scroll', this.onWindowScroll);
  }

  onWindowScroll = () => {
    this.showTopBtn = window.scrollY > 300;
  };

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onWindowScroll);
  }
}
