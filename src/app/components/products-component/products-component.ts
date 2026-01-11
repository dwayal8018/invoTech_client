import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ThemeService } from '../../services/theme-service';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';

interface Product {
  id: number;
  name: string;
  category: string;
  brand?: string;
  purchasePrice: number;
  minSellingPrice: number;
  price: number;
  quantity: number;
  reorderLimit: number;
  sku: string;
  status: string;
  // stock: number;
  expiryDate?: Date | null;
  supplier: string;
  description: string;
}

@Component({
  selector: 'app-products',
  imports: [MatIconModule, DatePipe, CurrencyPipe, CommonModule,
    // MatTableModule,
    // MatPaginatorModule,
    // MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    // MatChipsModule,
    // MatMenuModule,
    FormsModule],
  templateUrl: './products-component.html',
  styleUrls: ['./products-component.css']
})
export class ProductsComponent implements OnInit {

  displayedColumns: string[] = ['name', 'category', 'brand', 'purchasePrice', 'minSellingPrice', 'stock', 'expiry', 'actions'];

  lowStockCount = 0;
  expiringSoonCount = 0;
  showForm = false;
  isEditMode = false;

  formModel: Product = {} as Product;
  @ViewChild('deleteDialog') deleteDialog!: TemplateRef<any>;
  dialogRef!: MatDialogRef<any>;
  productToDelete!: Product | null;
  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      brand: 'SoundX',
      purchasePrice: 2500,
      minSellingPrice: 2800,
      price: 2999,
      quantity: 45,
      reorderLimit: 10,
      sku: 'WH-001',
      status: 'active',
      expiryDate: null,
      supplier: 'Tech Distributors',
      description: 'High-quality wireless headphones with noise cancellation'
    },
    {
      id: 2,
      name: 'Cotton T-Shirt',
      category: 'Clothing',
      brand: 'FashionLine',
      purchasePrice: 600,
      minSellingPrice: 750,
      price: 899,
      quantity: 120,
      reorderLimit: 20,
      sku: 'CT-002',
      status: 'active',
      expiryDate: null,
      supplier: 'Apparel Co.',
      description: 'Comfortable cotton t-shirt in various sizes'
    },
    {
      id: 3,
      name: 'Organic Apples',
      category: 'Food',
      brand: 'FarmFresh',
      purchasePrice: 120,
      minSellingPrice: 140,
      price: 150,
      quantity: 5,
      reorderLimit: 10,
      sku: 'OA-003',
      status: 'low_stock',
      expiryDate: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000), // expires in 3 days
      supplier: 'Local Farm',
      description: 'Fresh organic apples, 1kg pack'
    },
    {
      id: 4,
      name: 'Programming Book',
      category: 'Books',
      brand: 'TechPress',
      purchasePrice: 1000,
      minSellingPrice: 1200,
      price: 1299,
      quantity: 0,
      reorderLimit: 5,
      sku: 'PB-004',
      status: 'inactive',
      expiryDate: null,
      supplier: 'Book Distributors',
      description: 'Comprehensive guide to modern programming'
    },
    {
      id: 5,
      name: 'Garden Tools Set',
      category: 'Home & Garden',
      brand: 'GardenPro',
      purchasePrice: 2000,
      minSellingPrice: 2300,
      price: 2499,
      quantity: 25,
      reorderLimit: 5,
      sku: 'GT-005',
      status: 'active',
      expiryDate: null,
      supplier: 'Home Supplies Ltd.',
      description: 'Complete set of essential garden tools'
    }
  ];
  productsCount: Number = 0;
  constructor(public themeService: ThemeService, private dialog: MatDialog, private cd: ChangeDetectorRef) { }

  ngOnInit() {
    // Load products (replace with API call)
    this.calculateStats();
    this.productsCount = this.products.length;
  }

  calculateStats() {
    const today = new Date();
    this.lowStockCount = this.products.filter(p => p.quantity <= p.reorderLimit).length;
    this.expiringSoonCount = this.products.filter(p => p.expiryDate && new Date(p.expiryDate) <= new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)).length;
  }

  isExpiringSoon(date?: Date) {
    if (!date) return false;
    const today = new Date();
    const expiry = new Date(date);
    return expiry <= new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  }

  openAddProduct() {
    this.isEditMode = false;
    this.showForm = true;

    this.formModel = {
      id: Date.now(),
      name: '',
      category: '',
      brand: '',
      purchasePrice: 0,
      minSellingPrice: 0,
      price: 0,
      quantity: 0,
      reorderLimit: 0,
      sku: '',
      status: 'active',
      expiryDate: null,
      supplier: '',
      description: ''
    };
  }

  editProduct(product: Product) {
    this.isEditMode = true;
    this.showForm = true;
    this.formModel = { ...product };
  }

  saveProduct() {
    if (this.isEditMode) {
      const index = this.products.findIndex(p => p.id === this.formModel.id);
      if (index > -1) this.products[index] = { ...this.formModel };
    } else {
      this.products.push({ ...this.formModel });
    }

    this.showForm = false;
    this.calculateStats();
  }
  cancelForm() {
    this.showForm = false;
  }

  deleteProduct(product: Product) {
    // Save product to delete
    this.productToDelete = product;

    // Open dialog
    this.dialogRef = this.dialog.open(this.deleteDialog, {
      width: '400px'
    });
  }

  confirmDelete() {
    if (!this.productToDelete) return;
    this.products = this.products.filter(p => p.id !== this.productToDelete!.id);
    this.calculateStats();
    this.dialogRef?.close();
    this.productToDelete = null;
    this.cd.detectChanges();
  }

}
