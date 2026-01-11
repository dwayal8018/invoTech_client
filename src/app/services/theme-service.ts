import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Observable for theme changes
  private darkTheme = new BehaviorSubject<boolean>(false);
  darkTheme$ = this.darkTheme.asObservable();

  constructor() {
    // Load theme from localStorage if available
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.setDarkTheme(true);
    } else {
      this.setDarkTheme(false);
    }
  }

  // Getter
  get isDarkTheme(): boolean {
    return this.darkTheme.value;
  }

  // Toggle theme
  toggleTheme() {
    this.setDarkTheme(!this.isDarkTheme);
  }

  // Apply theme
  setDarkTheme(isDark: boolean) {
    this.darkTheme.next(isDark);
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
}
