import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { ProductService, Product } from '../../services/product';
import { SaleService, CartItem, Sale } from '../../services/sale';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-pos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatDividerModule,
    MatSnackBarModule
  ],
  templateUrl: './pos.html',
  styleUrl: './pos.css',
})
export class Pos implements OnInit {
  products: Product[] = [];
  searchQuery: string = '';
  searchResults: Product[] = [];
  cartItems: CartItem[] = [];
  paymentMethod: string = 'cash';
  customerName: string = '';
  customerPhone: string = '';
  discount: number = 0;

  constructor(
    private productService: ProductService,
    private saleService: SaleService,
    private snackBar: MatSnackBar,
    public themeService: ThemeService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products = products;
        this.searchResults = products.slice(0, 20); // Show first 20 products initially
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.snackBar.open('Error loading products', 'Close', { duration: 3000 });
      }
    });
  }

  searchProducts() {
    if (!this.searchQuery.trim()) {
      this.searchResults = this.products.slice(0, 20);
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.searchResults = this.products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.barcode.includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query)
    );
  }

  addToCart(product: Product) {
    const existingItem = this.cartItems.find(item => item.product.id === product.id);

    if (existingItem) {
      if (existingItem.quantity < product.quantity) {
        existingItem.quantity++;
        existingItem.total = existingItem.quantity * existingItem.unitPrice;
        existingItem.profit = (existingItem.unitPrice - existingItem.product.costPrice) * existingItem.quantity;
      } else {
        this.snackBar.open('Not enough stock available', 'Close', { duration: 2000 });
      }
    } else {
      const cartItem: CartItem = {
        product: product,
        quantity: 1,
        unitPrice: product.minSellingPrice,
        total: product.minSellingPrice,
        profit: product.minSellingPrice - product.costPrice
      };
      this.cartItems.push(cartItem);
    }

    this.snackBar.open(`${product.name} added to cart`, 'Close', { duration: 1500 });
  }

  updateQuantity(index: number, newQuantity: number) {
    if (newQuantity <= 0) {
      this.removeFromCart(index);
      return;
    }

    const item = this.cartItems[index];
    if (newQuantity > item.product.quantity) {
      this.snackBar.open('Not enough stock available', 'Close', { duration: 2000 });
      return;
    }

    item.quantity = newQuantity;
    item.total = item.quantity * item.unitPrice;
    item.profit = (item.unitPrice - item.product.costPrice) * item.quantity;
  }

  removeFromCart(index: number) {
    const removedItem = this.cartItems.splice(index, 1)[0];
    this.snackBar.open(`${removedItem.product.name} removed from cart`, 'Close', { duration: 1500 });
  }

  clearCart() {
    this.cartItems = [];
    this.customerName = '';
    this.customerPhone = '';
    this.discount = 0;
    this.paymentMethod = 'cash';
    this.snackBar.open('Cart cleared', 'Close', { duration: 1500 });
  }

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.total, 0);
  }

  get total(): number {
    return Math.max(0, this.subtotal - this.discount);
  }

  get totalProfit(): number {
    return this.cartItems.reduce((sum, item) => sum + item.profit, 0);
  }

  get itemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  completeSale() {
    if (this.cartItems.length === 0) {
      this.snackBar.open('Cart is empty', 'Close', { duration: 2000 });
      return;
    }

    const sale: Sale = {
      invoiceNumber: this.generateInvoiceNumber(),
      customerName: this.customerName || undefined,
      customerPhone: this.customerPhone || undefined,
      items: this.cartItems,
      subtotal: this.subtotal,
      discount: this.discount,
      total: this.total,
      profit: this.totalProfit,
      paymentMethod: this.paymentMethod,
      date: new Date()
    };

    this.saleService.createSale(sale).subscribe({
      next: (createdSale) => {
        this.snackBar.open(`Sale completed! Invoice: ${createdSale.invoiceNumber}`, 'Close', { duration: 5000 });
        this.clearCart();
      },
      error: (error) => {
        console.error('Error completing sale:', error);
        this.snackBar.open('Error completing sale', 'Close', { duration: 3000 });
      }
    });
  }

  private generateInvoiceNumber(): string {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
    return `INV-${dateStr}-${timeStr}`;
  }

  startNewSale() {
    this.clearCart();
    this.searchQuery = '';
    this.searchProducts();
  }
}
