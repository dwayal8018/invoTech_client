import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ThemeService } from '../../services/theme-service';

interface Product {
  id: number;
  name: string;
  category: string;
}

interface PurchaseItem {
  productId: number;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

interface Purchase {
  purchaseDate: string;
  supplier: string;
  invoiceNumber: string;
  totalAmount: number;
  purchaseItems: PurchaseItem[];
}

@Component({
  selector: 'app-purchase-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './purchase-component.html',
  styleUrls: ['./purchase-component.css']
})
export class PurchaseComponent implements OnInit {
  purchases: Purchase[] = [];
  products: Product[] = [];
  newPurchase: Purchase = this.createEmptyPurchase();
  newItem: PurchaseItem = this.createEmptyItem();
  showForm = false;
  isEditMode = false;
  editIndex: number | null = null;

  constructor(public themeService: ThemeService) {}

  ngOnInit(): void {
    this.products = this.getDummyProducts();
    this.purchases = this.getDummyPurchases();
  }

  createEmptyPurchase(): Purchase {
    return {
      purchaseDate: new Date().toISOString().split('T')[0],
      supplier: '',
      invoiceNumber: '',
      totalAmount: 0,
      purchaseItems: []
    };
  }

  createEmptyItem(): PurchaseItem {
    return { productId: 0, quantity: 0, unitCost: 0, totalCost: 0 };
  }

  getDummyProducts(): Product[] {
    return [
      { id: 1, name: 'Laptop', category: 'Electronics' },
      { id: 2, name: 'Monitor', category: 'Electronics' },
      { id: 3, name: 'Keyboard', category: 'Electronics' },
      { id: 4, name: 'Mouse', category: 'Electronics' },
      { id: 5, name: 'Printer', category: 'Electronics' },
      { id: 6, name: 'Router', category: 'Electronics' },
      { id: 7, name: 'Speakers', category: 'Electronics' },
      { id: 8, name: 'Webcam', category: 'Electronics' },
      { id: 9, name: 'External HDD', category: 'Electronics' },
      { id: 10, name: 'USB Hub', category: 'Electronics' }
    ];
  }

  getDummyPurchases(): Purchase[] {
    return [
      {
        purchaseDate: '2024-01-01',
        supplier: 'Tech Supplies Co.',
        invoiceNumber: 'INV-001',
        totalAmount: 25000,
        purchaseItems: [
          { productId: 1, quantity: 2, unitCost: 10000, totalCost: 20000 },
          { productId: 2, quantity: 1, unitCost: 5000, totalCost: 5000 }
        ]
      },
      {
        purchaseDate: '2024-01-05',
        supplier: 'Gadget World',
        invoiceNumber: 'INV-002',
        totalAmount: 36000,
        purchaseItems: [
          { productId: 3, quantity: 5, unitCost: 3000, totalCost: 15000 },
          { productId: 4, quantity: 3, unitCost: 7000, totalCost: 21000 }
        ]
      }
    ];
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  addItem(): void {
    if (!this.newItem.productId || !this.newItem.quantity || !this.newItem.unitCost) return;

    this.newItem.totalCost = this.newItem.quantity * this.newItem.unitCost;
    this.newPurchase.purchaseItems.push({ ...this.newItem });
    this.calculateTotal();
    this.newItem = this.createEmptyItem();
  }

  removeItem(index: number): void {
    this.newPurchase.purchaseItems.splice(index, 1);
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.newPurchase.totalAmount = this.newPurchase.purchaseItems.reduce((sum, item) => sum + item.totalCost, 0);
  }

  getProductName(productId: number): string {
    const p = this.products.find(x => x.id === productId);
    return p ? p.name : 'Unknown';
  }

  savePurchase(): void {
    if (!this.newPurchase.supplier || !this.newPurchase.invoiceNumber || !this.newPurchase.purchaseItems.length) return;

    if (this.isEditMode && this.editIndex !== null) {
      this.purchases[this.editIndex] = { ...this.newPurchase };
    } else {
      this.purchases.push({ ...this.newPurchase });
    }

    this.resetForm();
    this.showForm = false;
  }

  editPurchase(purchase: Purchase, index: number): void {
    this.newPurchase = JSON.parse(JSON.stringify(purchase));
    this.isEditMode = true;
    this.editIndex = index;
    this.showForm = true;
  }

  viewPurchaseDetails(purchase: Purchase): void {
    // TODO: Implement view details functionality
    console.log('View purchase details:', purchase);
  }

  resetForm(): void {
    this.newPurchase = this.createEmptyPurchase();
    this.newItem = this.createEmptyItem();
    this.isEditMode = false;
    this.editIndex = null;
  }
}
