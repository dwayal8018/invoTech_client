import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  total: number;
  profit: number;
}

export interface Sale {
  id?: number;
  invoiceNumber: string;
  customerName?: string;
  customerPhone?: string;
  items: CartItem[]; // CartItem array
  subtotal: number;
  discount: number;
  total: number;
  profit: number;
  paymentMethod: string;
  date: Date;
}

@Injectable({
  providedIn: 'root',
})
export class SaleService {
  private apiUrl = '/api/sales'; // Adjust based on your backend URL
  private headers = new HttpHeaders({
    'X-Tenant-Db': 'tenant1' // Replace with actual tenant database name
  });

  constructor(private http: HttpClient) { }

  getAll(): Observable<Sale[]> {
    return this.http.get<Sale[]>(this.apiUrl, { headers: this.headers });
  }

  getById(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }

  createSale(sale: Sale): Observable<Sale> {
    return this.http.post<Sale>(this.apiUrl, sale, { headers: this.headers });
  }

  update(id: number, sale: Sale): Observable<Sale> {
    return this.http.put<Sale>(`${this.apiUrl}/${id}`, sale, { headers: this.headers });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }

  getRecentSales(): Observable<Sale[]> {
    // Return dummy data for demonstration
    const dummySales: Sale[] = [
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

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(dummySales);
        observer.complete();
      }, 300); // Simulate network delay
    });
  }
}
