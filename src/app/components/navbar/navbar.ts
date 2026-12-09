import { Component} from '@angular/core';
import { RouterLink} from '@angular/router';
import { AuthService } from '../../services/auth'; 
import {Router} from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{
  isDarkMode = false;
  loggedUser = '';

  constructor(private authService: AuthService, private router: Router) {
    this.authService.isLoggedIn$.subscribe(isLoggedIn => {
    const user = isLoggedIn? this.authService.loggedUser(): null;

    this.loggedUser = user?.name || 'Guest'
    })

    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';

    document.documentElement.setAttribute(
      'data-theme',
      this.isDarkMode ? 'dark' : 'light'
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;

    const newTheme = this.isDarkMode ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  }
}
