import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './product-add.html',
  styleUrls: ['./product-add.css']
})
export class ProductAddComponent implements OnInit {
  productForm: FormGroup;
  isLoading = false;
  selectedImage: string | null = null;
  selectedFile: File | null = null;
  isEditMode = false;
  productId: number = 0;
  pageTitle = 'Add Product';
  submitButtonText = 'Add Product';

  categories = [
    'Electronics',
    'Clothing',
    'Food',
    'Books',
    'Home & Garden',
    'Sports & Outdoors',
    'Health & Beauty',
    'Automotive',
    'Toys & Games',
    'Office Supplies'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      sku: ['', [Validators.required]],
      category: ['', [Validators.required]],
      price: ['', [Validators.required, Validators.min(0.01)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      status: ['active'],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.productId;

    if (this.isEditMode) {
      this.pageTitle = 'Edit Product';
      this.submitButtonText = 'Update Product';
      this.loadProduct();
    }
  }

  loadProduct(): void {
    // TODO: Load product data from API
    // For now, using mock data
    const mockProduct = {
      id: this.productId,
      name: 'Wireless Headphones',
      sku: 'WH-001',
      category: 'Electronics',
      price: 2999,
      stock: 45,
      status: 'active',
      description: 'High-quality wireless headphones with noise cancellation',
      image: null
    };

    this.productForm.patchValue(mockProduct);
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB.');
        return;
      }

      this.selectedFile = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.selectedImage = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.selectedImage = null;
    this.selectedFile = null;
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isLoading = true;

      const formData = new FormData();
      const formValue = this.productForm.value;

      // Append form data
      Object.keys(formValue).forEach(key => {
        if (formValue[key] !== null && formValue[key] !== undefined) {
          formData.append(key, formValue[key]);
        }
      });

      // Append image if selected
      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      }

      // TODO: Implement API call to save/update product
      console.log(`${this.isEditMode ? 'Update' : 'Create'} product:`, formValue);
      console.log('Image file:', this.selectedFile);

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        // Navigate back to product list
        this.router.navigate(['/products']);
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.productForm.controls).forEach(key => {
      const control = this.productForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.productForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${this.getFieldLabel(fieldName)} is required`;
    }
    if (control?.hasError('minlength')) {
      return `${this.getFieldLabel(fieldName)} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control?.hasError('min')) {
      if (fieldName === 'price') {
        return 'Price must be greater than 0';
      }
      if (fieldName === 'stock') {
        return 'Stock cannot be negative';
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      name: 'Product name',
      sku: 'SKU',
      category: 'Category',
      price: 'Price',
      stock: 'Stock quantity'
    };
    return labels[fieldName] || fieldName;
  }
}
