import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Borrowing {
  id: number;
  productId: number;
  productName: string;
  borrowerName: string;
  borrowerContact: string;
  borrowDate: Date;
  returnDate?: Date;
  expectedReturnDate: Date;
  status: 'borrowed' | 'returned' | 'overdue';
  notes?: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class BorrowingService {
  private apiUrl = 'http://localhost:3000/api/borrowings';

  constructor(private http: HttpClient) { }
 dummyBorrowings: Borrowing[] = [
      {
        id: 1,
        productId: 1,
        productName: 'Laptop Dell Inspiron 15',
        borrowerName: 'John Doe',
        borrowerContact: 'john.doe@example.com',
        borrowDate: new Date('2023-10-01'),
        expectedReturnDate: new Date('2023-10-15'),
        status: 'returned',
        returnDate: new Date('2023-10-10'),
        notes: 'Returned in good condition',
        quantity: 1
      },
      {
        id: 2,
        productId: 2,
        productName: 'Wireless Optical Mouse',
        borrowerName: 'Jane Smith',
        borrowerContact: 'jane.smith@example.com',
        borrowDate: new Date('2023-10-05'),
        expectedReturnDate: new Date('2023-10-20'),
        status: 'borrowed',
        notes: 'For office use',
        quantity: 1
      },
      {
        id: 3,
        productId: 3,
        productName: 'USB Flash Drive 32GB',
        borrowerName: 'Bob Johnson',
        borrowerContact: 'bob.johnson@example.com',
        borrowDate: new Date('2023-09-25'),
        expectedReturnDate: new Date('2023-10-05'),
        status: 'overdue',
        notes: 'Urgent return needed',
        quantity: 1
      },
      {
        id: 4,
        productId: 4,
        productName: 'Bluetooth Headphones WH-1000XM4',
        borrowerName: 'Alice Brown',
        borrowerContact: 'alice.brown@example.com',
        borrowDate: new Date('2023-10-08'),
        expectedReturnDate: new Date('2023-10-22'),
        status: 'borrowed',
        notes: 'For presentation',
        quantity: 1
      },
      {
        id: 5,
        productId: 5,
        productName: 'External Hard Drive 1TB',
        borrowerName: 'Charlie Wilson',
        borrowerContact: 'charlie.wilson@example.com',
        borrowDate: new Date('2023-09-30'),
        expectedReturnDate: new Date('2023-10-14'),
        status: 'returned',
        returnDate: new Date('2023-10-12'),
        notes: 'Data backup completed',
        quantity: 1
      },
      {
        id: 6,
        productId: 6,
        productName: 'Mechanical Gaming Keyboard',
        borrowerName: 'Diana Prince',
        borrowerContact: 'diana.prince@example.com',
        borrowDate: new Date('2023-10-03'),
        expectedReturnDate: new Date('2023-10-17'),
        status: 'borrowed',
        notes: 'Gaming tournament',
        quantity: 1
      },
      {
        id: 7,
        productId: 7,
        productName: 'Samsung Galaxy S23',
        borrowerName: 'Eve Davis',
        borrowerContact: 'eve.davis@example.com',
        borrowDate: new Date('2023-09-20'),
        expectedReturnDate: new Date('2023-10-04'),
        status: 'overdue',
        notes: 'Testing purposes',
        quantity: 1
      },
      {
        id: 8,
        productId: 8,
        productName: 'LED Monitor 24 inch Full HD',
        borrowerName: 'Frank Miller',
        borrowerContact: 'frank.miller@example.com',
        borrowDate: new Date('2023-10-07'),
        expectedReturnDate: new Date('2023-10-21'),
        status: 'borrowed',
        notes: 'Extended display setup',
        quantity: 1
      },
      {
        id: 9,
        productId: 9,
        productName: 'Power Bank 10000mAh Fast Charge',
        borrowerName: 'Grace Lee',
        borrowerContact: 'grace.lee@example.com',
        borrowDate: new Date('2023-10-02'),
        expectedReturnDate: new Date('2023-10-16'),
        status: 'returned',
        returnDate: new Date('2023-10-14'),
        notes: 'Charged and returned',
        quantity: 1
      },
      {
        id: 10,
        productId: 10,
        productName: 'HD Webcam 1080p',
        borrowerName: 'Henry Taylor',
        borrowerContact: 'henry.taylor@example.com',
        borrowDate: new Date('2023-10-06'),
        expectedReturnDate: new Date('2023-10-20'),
        status: 'borrowed',
        notes: 'Video conference',
        quantity: 1
      }
    ];
  getAll(): Observable<Borrowing[]> {
    return of(this.dummyBorrowings);
    // return this.http.get<Borrowing[]>(this.apiUrl);
  }

  getById(id: number): Observable<Borrowing> {    

    const borrowing = this.dummyBorrowings.find(b => b.id === id);
    return new Observable(observer => {
      setTimeout(() => {
        if (borrowing) {
          observer.next(borrowing);
          observer.complete();
        } else {
          observer.error('Borrowing not found');
        }
      }, 500); // Simulate network delay
    });
  }

  create(borrowing: Omit<Borrowing, 'id'>): Observable<Borrowing> {
    return this.http.post<Borrowing>(this.apiUrl, borrowing);
  }

  update(id: number, borrowing: Partial<Borrowing>): Observable<Borrowing> {
    return this.http.put<Borrowing>(`${this.apiUrl}/${id}`, borrowing);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  returnBorrowing(id: number, returnDate: Date): Observable<Borrowing> {
    return this.http.patch<Borrowing>(`${this.apiUrl}/${id}/return`, { returnDate });
  }

  getOverdue(): Observable<Borrowing[]> {
    return this.http.get<Borrowing[]>(`${this.apiUrl}/overdue`);
  }
}
