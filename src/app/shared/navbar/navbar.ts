import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  @Input() sidebarOpen: boolean = true;
  @Output() toggleSidebar = new EventEmitter<void>(); // For hamburger on mobile
  @Input() isDarkTheme = false; // Receive current theme
  @Output() toggleTheme = new EventEmitter<void>(); // Emit toggle event

  constructor(public themeService: ThemeService) { }

  notifications = [
    { message: 'New sale: ₹2,500', time: '2m ago', type: 'sale' },
    { message: 'Low stock alert: Product X', time: '1h ago', type: 'alert' }
  ];

  profileMenuOpen = false;
  notificationsOpen = false;

  onToggleTheme() {
    //this.toggleTheme.emit();
    this.themeService.toggleTheme();
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  getIconByType(type: string): string {
    switch (type) {
      case 'sale': return 'shopping_cart';
      case 'alert': return 'warning';
      default: return 'info';
    }
  }
}
