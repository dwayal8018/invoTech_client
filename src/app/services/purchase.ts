import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PurchaseItem {
  id?: number;
  productId: number;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

export interface Purchase {
  id?: number;
  purchaseDate: string;
  supplier: string;
  invoiceNumber: string;
  totalAmount: number;
  purchaseItems: PurchaseItem[];
}

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private apiUrl = '/api/purchases'; // Adjust based on your backend URL
  private headers = new HttpHeaders({
    'X-Tenant-Db': 'tenant1' // Replace with actual tenant database name
  });

  constructor(private http: HttpClient) {}

  getAll(): Observable<Purchase[]> {
    return this.http.get<Purchase[]>(this.apiUrl, { headers: this.headers });
  }

  getById(id: number): Observable<Purchase> {
    return this.http.get<Purchase>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }

  create(purchase: Purchase): Observable<Purchase> {
    return this.http.post<Purchase>(this.apiUrl, purchase, { headers: this.headers });
  }

  update(id: number, purchase: Purchase): Observable<Purchase> {
    return this.http.put<Purchase>(`${this.apiUrl}/${id}`, purchase, { headers: this.headers });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }
}
