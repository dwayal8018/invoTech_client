import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatListModule
  ],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Input() isOpen = true;
  @Output() toggle = new EventEmitter<void>();

  constructor(public themeService: ThemeService) {}

  get isCollapsed(): boolean {
    return !this.isOpen;
  }

  menuItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard', active: true },
    { label: 'Products', icon: 'inventory', route: '/products', active: false },
    { label: 'POS', icon: 'point_of_sale', route: '/pos', active: false },
    { label: 'Sales', icon: 'shopping_cart', route: '/sales', active: false },
    { label: 'Purchases', icon: 'shopping_bag', route: '/purchases', active: false },
    { label: 'Stock', icon: 'analytics', route: '/stocks', active: false },
    { label: 'Reports', icon: 'bar_chart', route: '/reports', active: false },
    { label: 'Borrowing', icon: 'account_balance_wallet', route: '/borrowing', active: false }
  ];

  onToggleSidebar() {
    this.toggle.emit();
  }

  setActiveItem(item: any) {
    this.menuItems.forEach(menuItem => menuItem.active = false);
    item.active = true;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
