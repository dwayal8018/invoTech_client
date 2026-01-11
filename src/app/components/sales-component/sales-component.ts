import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ProductService, Product } from '../../services/product';
import { SaleService, Sale, CartItem } from '../../services/sale';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-sales-component',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    MatSortModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './sales-component.html',
  styleUrl: './sales-component.css',
})
export class SalesComponent {

  // Search and products
  searchQuery: string = '';
  searchResults: Product[] = [];
  allProducts: Product[] = [];

  // Cart
  cartItems: CartItem[] = [];

  // Invoice details
  customerName: string = '';
  customerPhone: string = '';
  discountAmount: number = 0;
  paymentMethod: string = 'cash';

  // Calculations
  subtotal: number = 0;
  total: number = 0;
  totalProfit: number = 0;

  // Recent sales
  recentSales: Sale[] = [];
  filteredSales: Sale[] = [];

  // Filters
  fromDate: Date | null = null;
  toDate: Date | null = null;
  selectedPaymentMethod: string = '';

  // Modal
  showSaleDetails: boolean = false;
  selectedSale: Sale | null = null;

  // Table columns
  displayedColumns: string[] = ['invoiceNumber', 'customer', 'date', 'items', 'total', 'profit', 'paymentMethod', 'actions'];

  constructor(
    private productService: ProductService,
    private saleService: SaleService,
    public themeService: ThemeService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadProducts();
    this.loadRecentSales();
    this.filterSales(); // Initialize filtered sales
    this.searchProducts(); // Show initial products
  }

  loadProducts() {
    this.allProducts = [
      {
        id: 1,
        name: 'Laptop Dell Inspiron',
        category: 'Electronics',
        brand: 'Dell',
        description: '15.6 inch laptop with Intel Core i5',
        barcode: '1234567890123',
        supplier: 'Dell India',
        costPrice: 45000,
        minSellingPrice: 50000,
        maxSellingPrice: 55000,
        quantity: 10,
        expiryDate: new Date('2025-12-31')
      },
      {
        id: 2,
        name: 'Wireless Mouse',
        category: 'Accessories',
        brand: 'Logitech',
        description: 'Optical wireless mouse with USB receiver',
        barcode: '1234567890124',
        supplier: 'Logitech India',
        costPrice: 800,
        minSellingPrice: 1200,
        maxSellingPrice: 1500,
        quantity: 25,
        expiryDate: null
      },
      {
        id: 3,
        name: 'USB Flash Drive 32GB',
        category: 'Storage',
        brand: 'SanDisk',
        description: 'USB 3.0 flash drive 32GB capacity',
        barcode: '1234567890125',
        supplier: 'SanDisk India',
        costPrice: 300,
        minSellingPrice: 500,
        maxSellingPrice: 600,
        quantity: 50,
        expiryDate: null
      },
      {
        id: 4,
        name: 'Bluetooth Headphones',
        category: 'Audio',
        brand: 'Sony',
        description: 'Wireless Bluetooth headphones with noise cancellation',
        barcode: '1234567890126',
        supplier: 'Sony India',
        costPrice: 2500,
        minSellingPrice: 4000,
        maxSellingPrice: 4500,
        quantity: 15,
        expiryDate: null
      },
      {
        id: 5,
        name: 'External Hard Drive 1TB',
        category: 'Storage',
        brand: 'Western Digital',
        description: 'Portable external hard drive 1TB USB 3.0',
        barcode: '1234567890127',
        supplier: 'WD India',
        costPrice: 3500,
        minSellingPrice: 5000,
        maxSellingPrice: 5500,
        quantity: 8,
        expiryDate: null
      },
      {
        id: 6,
        name: 'Gaming Keyboard',
        category: 'Gaming',
        brand: 'Razer',
        description: 'Mechanical gaming keyboard with RGB lighting',
        barcode: '1234567890128',
        supplier: 'Razer India',
        costPrice: 4500,
        minSellingPrice: 7000,
        maxSellingPrice: 8000,
        quantity: 12,
        expiryDate: null
      },
      {
        id: 7,
        name: 'Smartphone Samsung Galaxy',
        category: 'Mobile',
        brand: 'Samsung',
        description: 'Android smartphone with 128GB storage',
        barcode: '1234567890129',
        supplier: 'Samsung India',
        costPrice: 15000,
        minSellingPrice: 20000,
        maxSellingPrice: 22000,
        quantity: 20,
        expiryDate: null
      },
      {
        id: 8,
        name: 'LED Monitor 24 inch',
        category: 'Display',
        brand: 'LG',
        description: '24 inch Full HD LED monitor',
        barcode: '1234567890130',
        supplier: 'LG India',
        costPrice: 8000,
        minSellingPrice: 12000,
        maxSellingPrice: 13000,
        quantity: 6,
        expiryDate: null
      },
      {
        id: 9,
        name: 'Power Bank 10000mAh',
        category: 'Accessories',
        brand: 'Anker',
        description: 'Portable power bank with fast charging',
        barcode: '1234567890131',
        supplier: 'Anker India',
        costPrice: 1200,
        minSellingPrice: 1800,
        maxSellingPrice: 2000,
        quantity: 30,
        expiryDate: null
      },
      {
        id: 10,
        name: 'Webcam HD',
        category: 'Accessories',
        brand: 'Logitech',
        description: '1080p HD webcam for video calls',
        barcode: '1234567890132',
        supplier: 'Logitech India',
        costPrice: 1500,
        minSellingPrice: 2200,
        maxSellingPrice: 2500,
        quantity: 18,
        expiryDate: null
      }
    ];
    // this.productService.getAll().subscribe({
    //   next: (products: Product[]) => {
    //     this.allProducts = products;
    //   },
    //   error: (error: any) => {
    //     console.error('Error loading products:', error);
    //   }
    // });
  }

  loadRecentSales() {
    this.recentSales = [
      {
        id: 1,
        invoiceNumber: 'INV-20241201-143052',
        customerName: 'John Doe',
        customerPhone: '9876543210',
        items: [],
        subtotal: 5200,
        discount: 200,
        total: 5000,
        profit: 1200,
        paymentMethod: 'cash',
        date: new Date('2024-12-01T14:30:52')
      },
      {
        id: 2,
        invoiceNumber: 'INV-20241130-162145',
        customerName: 'Jane Smith',
        customerPhone: '9123456789',
        items: [],
        subtotal: 1800,
        discount: 0,
        total: 1800,
        profit: 600,
        paymentMethod: 'card',
        date: new Date('2024-11-30T16:21:45')
      },
      {
        id: 3,
        invoiceNumber: 'INV-20241129-112300',
        customerName: 'Bob Johnson',
        customerPhone: '8765432109',
        items: [],
        subtotal: 7000,
        discount: 500,
        total: 6500,
        profit: 2000,
        paymentMethod: 'upi',
        date: new Date('2024-11-29T11:23:00')
      },
      {
        id: 4,
        invoiceNumber: 'INV-20241128-094512',
        customerName: 'Alice Brown',
        customerPhone: '7654321098',
        items: [],
        subtotal: 1200,
        discount: 100,
        total: 1100,
        profit: 300,
        paymentMethod: 'cash',
        date: new Date('2024-11-28T09:45:12')
      },
      {
        id: 5,
        invoiceNumber: 'INV-20241127-153422',
        customerName: 'Charlie Wilson',
        customerPhone: '6543210987',
        items: [],
        subtotal: 2200,
        discount: 0,
        total: 2200,
        profit: 700,
        paymentMethod: 'credit',
        date: new Date('2024-11-27T15:34:22')
      }
    ];
    // this.saleService.getRecentSales().subscribe({
    //   next: (sales: Sale[]) => {
    //     this.recentSales = sales.slice(0, 5); // Show last 5 sales
    //   },
    //   error: (error: any) => {
    //     console.error('Error loading recent sales:', error);
    //   }
    // });
  }

  searchProducts() {
    if (this.searchQuery.trim().length === 0) {
      this.searchResults = this.allProducts.slice(0, 10); // Show first 10 products when no search
      return;
    }

    this.searchResults = this.allProducts.filter(product =>
      product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      (product.barcode && product.barcode.toLowerCase().includes(this.searchQuery.toLowerCase()))
    ).slice(0, 10); // Limit to 10 results
  }




  printInvoice() {
    // Simple print functionality - in real app, use proper invoice template
    window.print();
  }


  private generateInvoiceNumber(): string {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
    return `INV-${dateStr}-${timeStr}`;
  }

  filterSales() {
    let filtered = this.recentSales;

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(sale =>
        sale.invoiceNumber.toLowerCase().includes(query) ||
        (sale.customerName && sale.customerName.toLowerCase().includes(query)) ||
        (sale.customerPhone && sale.customerPhone.includes(query))
      );
    }

    // Filter by date range
    if (this.fromDate) {
      filtered = filtered.filter(sale => sale.date >= this.fromDate!);
    }
    if (this.toDate) {
      const endOfDay = new Date(this.toDate);
      endOfDay.setHours(23, 59, 59, 999);
      filtered = filtered.filter(sale => sale.date <= endOfDay);
    }

    // Filter by payment method
    if (this.selectedPaymentMethod) {
      filtered = filtered.filter(sale => sale.paymentMethod === this.selectedPaymentMethod);
    }

    this.filteredSales = filtered;
  }

  getTotalRevenue(): number {
    return this.recentSales.reduce((sum, sale) => sum + sale.total, 0);
  }

  getTotalProfit(): number {
    return this.recentSales.reduce((sum, sale) => sum + sale.profit, 0);
  }

  getAverageSale(): number {
    if (this.recentSales.length === 0) return 0;
    return Math.round(this.getTotalRevenue() / this.recentSales.length);
  }

  viewSaleDetails(sale: Sale) {
    this.selectedSale = sale;
    this.showSaleDetails = true;
  }

  closeSaleDetails() {
    this.showSaleDetails = false;
    this.selectedSale = null;
  }

  deleteSale(sale: Sale) {
    // In real app, call service to delete
    // For now, just remove from local array
    const index = this.recentSales.findIndex(s => s.id === sale.id);
    if (index > -1) {
      this.recentSales.splice(index, 1);
      this.filterSales();
    }
  }

  getPaymentColor(paymentMethod: string): string {
    switch (paymentMethod) {
      case 'cash': return 'primary';
      case 'card': return 'accent';
      case 'upi': return 'warn';
      case 'credit': return 'basic';
      default: return 'basic';
    }
  }

  startNewSale() {
    // Navigate to POS component for creating new sales
    this.router.navigate(['/pos']);
  }

}
