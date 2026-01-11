import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ThemeService } from '../../services/theme-service';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { BorrowingService, Borrowing } from '../../services/borrowing';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-borrowings',
  imports: [MatIconModule, DatePipe, CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    MatSnackBarModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    MatCheckboxModule,
    FormsModule],
  templateUrl: './borrowings-componentent.html',
  styleUrls: ['./borrowings-componentent.css']
})
export class BorrowingsComponent implements OnInit {

  displayedColumns: string[] = ['productName', 'borrowerName', 'borrowDate', 'expectedReturnDate', 'status', 'actions'];

  overdueCount = 0;
  activeCount = 0;
  showForm = false;
  isEditMode = false;

  formModel: Borrowing = {} as Borrowing;
  @ViewChild('deleteDialog') deleteDialog!: TemplateRef<any>;
  dialogRef!: MatDialogRef<any>;
  borrowingToDelete!: Borrowing | null;
  borrowings: Borrowing[] = [];
  borrowingsCount: number = 0;
  products: Product[] = [];
  searchTerm: string = '';
  selectedStatus: string = '';
  showOverdueOnly: boolean = false;
  filteredBorrowings: Borrowing[] = [];
  currentBorrowing: Borrowing = {} as Borrowing;

  constructor(
    public themeService: ThemeService,
    private dialog: MatDialog,
    private cd: ChangeDetectorRef,
    private borrowingService: BorrowingService,
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.loadBorrowings();
    this.loadProducts();
    this.filteredBorrowings = this.borrowings;
  }

  loadBorrowings() {
    this.borrowingService.getAll().subscribe({
      next: (borrowings: Borrowing[]) => {
        this.borrowings = borrowings;
        this.calculateStats();
        this.borrowingsCount = this.borrowings.length;
        this.applyFilters();
      },
      error: (error: any) => {
        console.error('Error loading borrowings:', error);
        this.snackBar.open('Error loading borrowings', 'Close', { duration: 3000 });
      }
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (products: Product[]) => {
        this.products = products;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    });
  }

  calculateStats() {
    this.overdueCount = this.borrowings.filter(b => b.status === 'overdue').length;
    this.activeCount = this.borrowings.filter(b => b.status === 'borrowed').length;
  }

  isOverdue(expectedReturnDate: Date): boolean {
    return new Date(expectedReturnDate) < new Date();
  }

  openAddBorrowing() {
    this.isEditMode = false;
    this.showForm = true;

    this.currentBorrowing = {
      id: 0,
      productId: 0,
      productName: '',
      borrowerName: '',
      borrowerContact: '',
      borrowDate: new Date(),
      expectedReturnDate: new Date(),
      status: 'borrowed',
      quantity: 1
    } as Borrowing;
  }

  editBorrowing(borrowing: Borrowing) {
    this.isEditMode = true;
    this.showForm = true;
    this.currentBorrowing = { ...borrowing };
  }

  saveBorrowing() {
    if (this.isEditMode) {
      this.borrowingService.update(this.currentBorrowing.id, this.currentBorrowing).subscribe({
        next: () => {
          this.loadBorrowings();
          this.showForm = false;
          this.snackBar.open('Borrowing updated successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Error updating borrowing:', error);
          this.snackBar.open('Error updating borrowing', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.borrowingService.create(this.currentBorrowing).subscribe({
        next: () => {
          this.loadBorrowings();
          this.showForm = false;
          this.snackBar.open('Borrowing added successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Error adding borrowing:', error);
          this.snackBar.open('Error adding borrowing', 'Close', { duration: 3000 });
        }
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }

  deleteBorrowing(borrowing: Borrowing) {
    this.borrowingToDelete = borrowing;
    this.dialogRef = this.dialog.open(this.deleteDialog, {
      width: '400px'
    });
  }

  confirmDelete() {
    if (!this.borrowingToDelete) return;
    this.borrowingService.delete(this.borrowingToDelete.id).subscribe({
      next: () => {
        this.loadBorrowings();
        this.dialogRef?.close();
        this.borrowingToDelete = null;
        this.snackBar.open('Borrowing deleted successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Error deleting borrowing:', error);
        this.snackBar.open('Error deleting borrowing', 'Close', { duration: 3000 });
      }
    });
  }

  returnBorrowing(borrowing: Borrowing) {
    this.borrowingService.returnBorrowing(borrowing.id, new Date()).subscribe({
      next: () => {
        this.loadBorrowings();
        this.snackBar.open('Borrowing returned successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Error returning borrowing:', error);
        this.snackBar.open('Error returning borrowing', 'Close', { duration: 3000 });
      }
    });
  }

  addBorrowing() {
    this.openAddBorrowing();
  }

  getTotalBorrowings(): number {
    return this.borrowings.length;
  }

  getActiveBorrowings(): number {
    return this.borrowings.filter(b => b.status === 'borrowed').length;
  }

  getOverdueCount(): number {
    return this.borrowings.filter(b => this.isOverdue(b.expectedReturnDate)).length;
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  getDateStatus(borrowing: Borrowing): string {
    if (borrowing.status === 'returned') return '';
    return this.isOverdue(borrowing.expectedReturnDate) ? 'overdue' : '';
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'borrowed': return 'primary';
      case 'returned': return 'accent';
      case 'overdue': return 'warn';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'borrowed': return 'Borrowed';
      case 'returned': return 'Returned';
      case 'overdue': return 'Overdue';
      default: return status;
    }
  }

  onProductChange() {
    const product = this.products.find(p => p.id === this.currentBorrowing.productId);
    if (product) {
      this.currentBorrowing.productName = product.name;
    }
  }

  applyFilters() {
    let filtered = this.borrowings;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(b =>
        b.productName.toLowerCase().includes(term) ||
        b.borrowerName.toLowerCase().includes(term)
      );
    }

    if (this.selectedStatus) {
      filtered = filtered.filter(b => b.status === this.selectedStatus);
    }

    if (this.showOverdueOnly) {
      filtered = filtered.filter(b => this.isOverdue(b.expectedReturnDate));
    }

    this.filteredBorrowings = filtered;
  }
}
