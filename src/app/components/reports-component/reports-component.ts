import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';


interface SalesReport {
  date: string;
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
}

interface InventoryReport {
  productName: string;
  currentStock: number;
  soldQuantity: number;
  stockValue: number;
  status: string;
}

@Component({
  selector: 'app-reports-component',
  imports: [],
  templateUrl: './reports-component.html',
  styleUrl: './reports-component.css',
})
export class ReportsComponent {
 filterForm: FormGroup;
  isLoading = false;

  // Sales Report Data
  salesReportColumns: string[] = ['date', 'totalSales', 'totalOrders', 'averageOrderValue'];
  salesReportData: SalesReport[] = [];

  // Inventory Report Data
  inventoryReportColumns: string[] = ['productName', 'currentStock', 'soldQuantity', 'stockValue', 'status'];
  inventoryReportData: InventoryReport[] = [];

  // Summary metrics
  totalRevenue = 0;
  totalOrders = 0;
  averageOrderValue = 0;
  lowStockItems = 0;

  reportTypes = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' }
  ];

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      reportType: ['monthly'],
      startDate: [new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)], // 30 days ago
      endDate: [new Date()]
    });
  }

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.isLoading = true;

    // TODO: Load real data from API
    setTimeout(() => {
      this.loadSalesReport();
      this.loadInventoryReport();
      this.calculateSummaryMetrics();
      this.isLoading = false;
    }, 1000);
  }

  loadSalesReport(): void {
    // Mock sales report data
    this.salesReportData = [
      { date: '2024-01-01', totalSales: 45000, totalOrders: 45, averageOrderValue: 1000 },
      { date: '2024-01-02', totalSales: 52000, totalOrders: 52, averageOrderValue: 1000 },
      { date: '2024-01-03', totalSales: 38000, totalOrders: 38, averageOrderValue: 1000 },
      { date: '2024-01-04', totalSales: 61000, totalOrders: 61, averageOrderValue: 1000 },
      { date: '2024-01-05', totalSales: 49000, totalOrders: 49, averageOrderValue: 1000 }
    ];
  }

  loadInventoryReport(): void {
    // Mock inventory report data
    this.inventoryReportData = [
      { productName: 'Wireless Headphones', currentStock: 45, soldQuantity: 15, stockValue: 134955, status: 'In Stock' },
      { productName: 'Cotton T-Shirt', currentStock: 120, soldQuantity: 30, stockValue: 107880, status: 'In Stock' },
      { productName: 'Organic Apples', currentStock: 5, soldQuantity: 45, stockValue: 750, status: 'Low Stock' },
      { productName: 'Programming Book', currentStock: 0, soldQuantity: 25, stockValue: 0, status: 'Out of Stock' },
      { productName: 'Garden Tools Set', currentStock: 25, soldQuantity: 10, stockValue: 62475, status: 'In Stock' }
    ];
  }

  calculateSummaryMetrics(): void {
    this.totalRevenue = this.salesReportData.reduce((sum, item) => sum + item.totalSales, 0);
    this.totalOrders = this.salesReportData.reduce((sum, item) => sum + item.totalOrders, 0);
    this.averageOrderValue = this.totalOrders > 0 ? this.totalRevenue / this.totalOrders : 0;
    this.lowStockItems = this.inventoryReportData.filter(item => item.status === 'Low Stock').length;
  }

  onFilterChange(): void {
    this.loadReports();
  }

  exportReport(format: 'pdf' | 'excel'): void {
    // TODO: Implement export functionality
    console.log(`Exporting report as ${format}`);
  }

  formatCurrency(amount: number): string {
    return '₹' + amount.toLocaleString();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'In Stock': return 'in-stock';
      case 'Low Stock': return 'low-stock';
      case 'Out of Stock': return 'out-of-stock';
      default: return '';
    }
  }
}
