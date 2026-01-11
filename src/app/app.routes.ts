import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/auth/login/login').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard) },

  { path: 'sales', loadComponent: () => import('./components/sales-component/sales-component').then(m => m.SalesComponent) },
  { path: 'purchases', loadComponent: () => import('./components/purchase-component/purchase-component').then(m => m.PurchaseComponent) },
  { path: 'stocks', loadComponent: () => import('./components/stock-component/stock-component').then(m => m.StockComponent) },
  { path: 'borrowing', loadComponent: () => import('./components/borrowings-componentent/borrowings-componentent').then(m => m.BorrowingsComponent) },

  { path: 'products', loadComponent: () => import('./components/products-component/products-component').then(m => m.ProductsComponent) },
  { path: 'products/add', loadComponent: () => import('./components/products/product-add/product-add').then(m => m.ProductAddComponent) },
  { path: 'products/edit/:id', loadComponent: () => import('./components/products/product-add/product-add').then(m => m.ProductAddComponent) },
  { path: 'pos', loadComponent: () => import('./components/pos/pos').then(m => m.Pos) },
  { path: 'reports', loadComponent: () => import('./components/reports-component/reports-component').then(m => m.ReportsComponent) },

  { path: '**', redirectTo: '/dashboard' }
];
