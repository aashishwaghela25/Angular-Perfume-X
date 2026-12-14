import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'prefumeX';

    showTopBtn = false;

    @HostListener('window:scroll')
    onWindowScroll() {
      this.showTopBtn = window.scrollY > 300;
    }
    scrollToTop(){
      window.scrollTo({top: 0, behavior: 'smooth'})
    }
}
