import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, ButtonModule],
  templateUrl: './header.html',
})
export class Header {
  isDark = false;

  toggleDark() {
    const html = document.documentElement;
    if (this.isDark) {
      html.classList.remove('app-dark');
    } else {
      html.classList.add('app-dark');
    }
    this.isDark = !this.isDark;
  }
}
