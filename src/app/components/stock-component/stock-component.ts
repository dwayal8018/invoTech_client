import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-stock-component',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatSnackBarModule,
    MatCardModule,
    MatChipsModule,
    MatCheckboxModule,
    FormsModule
  ],
  templateUrl: './stock-component.html',
  styleUrl: './stock-component.css',
})
export class StockComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  displayedColumns: string[] = ['name', 'category', 'brand', 'quantity', 'costPrice', 'minSellingPrice', 'supplier', 'expiryDate', 'actions'];

  // Filter properties
  searchTerm = '';
  selectedCategory = '';
  selectedBrand = '';
  selectedSupplier = '';
  showLowStock = false;

  // Form properties
  showForm = false;
  isEditMode = false;
  currentProduct: Product = this.getEmptyProduct();

  // Services
  private productService = inject(ProductService);
  private themeSvc = inject(ThemeService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit() {
    this.loadProducts();
  }

  get themeService() {
    return this.themeSvc;
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.snackBar.open('Error loading products', 'Close', { duration: 3000 });
      }
    });
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = !this.searchTerm ||
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.barcode.includes(this.searchTerm);

      const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
      const matchesBrand = !this.selectedBrand || product.brand === this.selectedBrand;
      const matchesSupplier = !this.selectedSupplier || product.supplier === this.selectedSupplier;
      const matchesLowStock = !this.showLowStock || product.quantity <= 5;

      return matchesSearch && matchesCategory && matchesBrand && matchesSupplier && matchesLowStock;
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  addProduct() {
    this.isEditMode = false;
    this.currentProduct = this.getEmptyProduct();
    this.showForm = true;
  }

  editProduct(product: Product) {
    this.isEditMode = true;
    this.currentProduct = { ...product };
    this.showForm = true;
  }

  saveProduct() {
    if (this.isEditMode) {
      this.productService.update(this.currentProduct.id, this.currentProduct).subscribe({
        next: () => {
          this.snackBar.open('Product updated successfully', 'Close', { duration: 3000 });
          this.loadProducts();
          this.toggleForm();
        },
        error: (error) => {
          console.error('Error updating product:', error);
          this.snackBar.open('Error updating product', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.productService.create(this.currentProduct).subscribe({
        next: () => {
          this.snackBar.open('Product added successfully', 'Close', { duration: 3000 });
          this.loadProducts();
          this.toggleForm();
        },
        error: (error) => {
          console.error('Error adding product:', error);
          this.snackBar.open('Error adding product', 'Close', { duration: 3000 });
        }
      });
    }
  }

  deleteProduct(product: Product) {
    if (confirm(`Are you sure you want to delete ${product.name}?`)) {
      this.productService.delete(product.id).subscribe({
        next: () => {
          this.snackBar.open('Product deleted successfully', 'Close', { duration: 3000 });
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          this.snackBar.open('Error deleting product', 'Close', { duration: 3000 });
        }
      });
    }
  }

  resetForm() {
    this.currentProduct = this.getEmptyProduct();
    this.isEditMode = false;
  }

  getEmptyProduct(): Product {
    return {
      id: 0,
      name: '',
      category: '',
      brand: '',
      description: '',
      barcode: '',
      supplier: '',
      costPrice: 0,
      minSellingPrice: 0,
      maxSellingPrice: 0,
      quantity: 0,
      expiryDate: null
    };
  }

  getUniqueValues(field: keyof Product): string[] {
    return [...new Set(this.products.map(p => p[field] as string).filter(v => v))];
  }

  getStockStatus(quantity: number): string {
    if (quantity === 0) return 'out-of-stock';
    if (quantity <= 5) return 'low-stock';
    return 'in-stock';
  }

  getStockStatusText(quantity: number): string {
    if (quantity === 0) return 'Out of Stock';
    if (quantity <= 5) return 'Low Stock';
    return 'In Stock';
  }

  getTotalValue(): number {
    return this.filteredProducts.reduce((sum, product) => sum + (product.costPrice * product.quantity), 0);
  }

  getLowStockCount(): number {
    return this.products.filter(p => p.quantity <= 5).length;
  }
}
