import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  description: string;
  barcode: string;
  supplier: string;
  costPrice: number;
  minSellingPrice: number;
  maxSellingPrice: number;
  quantity: number;
  expiryDate: Date | null;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
allProducts:Product[]=[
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
  private apiUrl = '/api/products'; // Adjust based on your backend URL
  private headers = new HttpHeaders({
    'X-Tenant-Db': 'tenant1' // Replace with actual tenant database name
  });

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    // Return dummy data for demonstration
    const dummyProducts: Product[] = [
      {
        id: 1,
        name: 'Laptop Dell Inspiron 15',
        category: 'Electronics',
        brand: 'Dell',
        description: '15.6 inch laptop with Intel Core i5, 8GB RAM, 512GB SSD',
        barcode: '1234567890123',
        supplier: 'Dell India Pvt Ltd',
        costPrice: 45000,
        minSellingPrice: 50000,
        maxSellingPrice: 55000,
        quantity: 10,
        expiryDate: null
      },
      {
        id: 2,
        name: 'Wireless Optical Mouse',
        category: 'Accessories',
        brand: 'Logitech',
        description: 'Optical wireless mouse with USB receiver, ergonomic design',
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
        description: 'USB 3.0 flash drive 32GB capacity, high-speed transfer',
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
        name: 'Bluetooth Headphones WH-1000XM4',
        category: 'Audio',
        brand: 'Sony',
        description: 'Wireless Bluetooth headphones with active noise cancellation',
        barcode: '1234567890126',
        supplier: 'Sony India Pvt Ltd',
        costPrice: 25000,
        minSellingPrice: 30000,
        maxSellingPrice: 35000,
        quantity: 15,
        expiryDate: null
      },
      {
        id: 5,
        name: 'External Hard Drive 1TB',
        category: 'Storage',
        brand: 'Western Digital',
        description: 'Portable external hard drive 1TB USB 3.0, shock resistant',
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
        name: 'Mechanical Gaming Keyboard',
        category: 'Gaming',
        brand: 'Razer',
        description: 'Mechanical gaming keyboard with RGB backlighting and anti-ghosting',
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
        name: 'Samsung Galaxy S23',
        category: 'Mobile',
        brand: 'Samsung',
        description: 'Android smartphone with 256GB storage, 8GB RAM, 50MP camera',
        barcode: '1234567890129',
        supplier: 'Samsung India',
        costPrice: 65000,
        minSellingPrice: 75000,
        maxSellingPrice: 85000,
        quantity: 20,
        expiryDate: null
      },
      {
        id: 8,
        name: 'LED Monitor 24 inch Full HD',
        category: 'Display',
        brand: 'LG',
        description: '24 inch Full HD LED monitor, 75Hz refresh rate',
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
        name: 'Power Bank 10000mAh Fast Charge',
        category: 'Accessories',
        brand: 'Anker',
        description: 'Portable power bank with fast charging, dual USB ports',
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
        name: 'HD Webcam 1080p',
        category: 'Accessories',
        brand: 'Logitech',
        description: '1080p HD webcam for video calls, auto-focus, stereo microphone',
        barcode: '1234567890132',
        supplier: 'Logitech India',
        costPrice: 1500,
        minSellingPrice: 2200,
        maxSellingPrice: 2500,
        quantity: 18,
        expiryDate: null
      },
      {
        id: 11,
        name: 'iPhone 14 Pro Max',
        category: 'Mobile',
        brand: 'Apple',
        description: 'iOS smartphone with 512GB storage, Pro camera system',
        barcode: '1234567890133',
        supplier: 'Apple India',
        costPrice: 125000,
        minSellingPrice: 135000,
        maxSellingPrice: 145000,
        quantity: 5,
        expiryDate: null
      },
      {
        id: 12,
        name: 'Graphics Card RTX 3060',
        category: 'Gaming',
        brand: 'NVIDIA',
        description: 'GeForce RTX 3060 graphics card, 12GB GDDR6',
        barcode: '1234567890134',
        supplier: 'NVIDIA India',
        costPrice: 25000,
        minSellingPrice: 35000,
        maxSellingPrice: 40000,
        quantity: 3,
        expiryDate: null
      },
      {
        id: 13,
        name: 'Wireless Router AC1200',
        category: 'Networking',
        brand: 'TP-Link',
        description: 'Dual-band wireless router, 1200Mbps, 4 antennas',
        barcode: '1234567890135',
        supplier: 'TP-Link India',
        costPrice: 1800,
        minSellingPrice: 2800,
        maxSellingPrice: 3200,
        quantity: 22,
        expiryDate: null
      },
      {
        id: 14,
        name: 'Bluetooth Speaker Portable',
        category: 'Audio',
        brand: 'JBL',
        description: 'Portable Bluetooth speaker, waterproof, 12 hours battery',
        barcode: '1234567890136',
        supplier: 'JBL India',
        costPrice: 2200,
        minSellingPrice: 3500,
        maxSellingPrice: 4000,
        quantity: 14,
        expiryDate: null
      },
      {
        id: 15,
        name: 'SSD 500GB NVMe',
        category: 'Storage',
        brand: 'Samsung',
        description: '500GB NVMe SSD, read speed up to 3500MB/s',
        barcode: '1234567890137',
        supplier: 'Samsung India',
        costPrice: 3200,
        minSellingPrice: 4800,
        maxSellingPrice: 5500,
        quantity: 16,
        expiryDate: null
      },
      {
        id: 16,
        name: 'Gaming Mouse RGB',
        category: 'Gaming',
        brand: 'Razer',
        description: 'RGB gaming mouse with 16,000 DPI optical sensor',
        barcode: '1234567890138',
        supplier: 'Razer India',
        costPrice: 2800,
        minSellingPrice: 4200,
        maxSellingPrice: 4800,
        quantity: 9,
        expiryDate: null
      },
      {
        id: 17,
        name: 'Smart Watch Series 8',
        category: 'Wearables',
        brand: 'Apple',
        description: 'GPS smartwatch with health monitoring, GPS + Cellular',
        barcode: '1234567890139',
        supplier: 'Apple India',
        costPrice: 35000,
        minSellingPrice: 45000,
        maxSellingPrice: 50000,
        quantity: 7,
        expiryDate: null
      },
      {
        id: 18,
        name: 'Printer All-in-One',
        category: 'Office',
        brand: 'HP',
        description: 'All-in-one inkjet printer, scanner, copier, wireless',
        barcode: '1234567890140',
        supplier: 'HP India',
        costPrice: 8500,
        minSellingPrice: 12500,
        maxSellingPrice: 14000,
        quantity: 4,
        expiryDate: null
      },
      {
        id: 19,
        name: 'Tablet 10.5 inch',
        category: 'Tablets',
        brand: 'Samsung',
        description: 'Android tablet with S Pen, 128GB storage',
        barcode: '1234567890141',
        supplier: 'Samsung India',
        costPrice: 22000,
        minSellingPrice: 28000,
        maxSellingPrice: 32000,
        quantity: 11,
        expiryDate: null
      },
      {
        id: 20,
        name: 'Drone with Camera 4K',
        category: 'Photography',
        brand: 'DJI',
        description: 'Foldable drone with 4K camera, GPS, follow-me mode',
        barcode: '1234567890142',
        supplier: 'DJI India',
        costPrice: 45000,
        minSellingPrice: 65000,
        maxSellingPrice: 75000,
        quantity: 2,
        expiryDate: null
      },
      {
        id: 21,
        name: 'Coffee Maker Automatic',
        category: 'Appliances',
        brand: 'Philips',
        description: 'Automatic coffee maker with grinder, 12 cup capacity',
        barcode: '1234567890143',
        supplier: 'Philips India',
        costPrice: 12000,
        minSellingPrice: 18000,
        maxSellingPrice: 20000,
        quantity: 6,
        expiryDate: null
      },
      {
        id: 22,
        name: 'Fitness Tracker Band',
        category: 'Wearables',
        brand: 'Fitbit',
        description: 'Fitness tracker with heart rate monitor, GPS, 7-day battery',
        barcode: '1234567890144',
        supplier: 'Fitbit India',
        costPrice: 4500,
        minSellingPrice: 7000,
        maxSellingPrice: 8000,
        quantity: 13,
        expiryDate: null
      },
      {
        id: 23,
        name: 'Projector 1080p HD',
        category: 'Display',
        brand: 'Epson',
        description: 'HD projector, 1080p, 3000 lumens, HDMI connectivity',
        barcode: '1234567890145',
        supplier: 'Epson India',
        costPrice: 25000,
        minSellingPrice: 38000,
        maxSellingPrice: 42000,
        quantity: 3,
        expiryDate: null
      },
      {
        id: 24,
        name: 'VR Headset Meta Quest 2',
        category: 'Gaming',
        brand: 'Meta',
        description: 'Standalone VR headset, 128GB, wireless controllers included',
        barcode: '1234567890146',
        supplier: 'Meta India',
        costPrice: 28000,
        minSellingPrice: 35000,
        maxSellingPrice: 40000,
        quantity: 8,
        expiryDate: null
      },
      {
        id: 25,
        name: 'Digital Camera DSLR',
        category: 'Photography',
        brand: 'Canon',
        description: 'DSLR camera with 18-55mm lens, 24.1MP sensor',
        barcode: '1234567890147',
        supplier: 'Canon India',
        costPrice: 35000,
        minSellingPrice: 45000,
        maxSellingPrice: 50000,
        quantity: 5,
        expiryDate: null
      },
      {
        id: 26,
        name: 'Air Purifier HEPA',
        category: 'Appliances',
        brand: 'Blueair',
        description: 'HEPA air purifier, removes 99.97% of airborne particles',
        barcode: '1234567890148',
        supplier: 'Blueair India',
        costPrice: 18000,
        minSellingPrice: 28000,
        maxSellingPrice: 32000,
        quantity: 4,
        expiryDate: null
      },
      {
        id: 27,
        name: 'Electric Scooter',
        category: 'Transportation',
        brand: 'Ola',
        description: 'Electric scooter, 70km range, foldable design',
        barcode: '1234567890149',
        supplier: 'Ola Electric',
        costPrice: 85000,
        minSellingPrice: 95000,
        maxSellingPrice: 105000,
        quantity: 1,
        expiryDate: null
      },
      {
        id: 28,
        name: 'Smart Home Hub',
        category: 'Smart Home',
        brand: 'Google',
        description: 'Smart home hub with Google Assistant, 4K streaming',
        barcode: '1234567890150',
        supplier: 'Google India',
        costPrice: 5500,
        minSellingPrice: 8500,
        maxSellingPrice: 9500,
        quantity: 12,
        expiryDate: null
      },
      {
        id: 29,
        name: 'Wireless Earbuds',
        category: 'Audio',
        brand: 'Apple',
        description: 'True wireless earbuds with active noise cancellation',
        barcode: '1234567890151',
        supplier: 'Apple India',
        costPrice: 15000,
        minSellingPrice: 19900,
        maxSellingPrice: 22900,
        quantity: 17,
        expiryDate: null
      },
      {
        id: 30,
        name: 'Robot Vacuum Cleaner',
        category: 'Appliances',
        brand: 'iRobot',
        description: 'Robot vacuum with mapping technology, self-emptying',
        barcode: '1234567890152',
        supplier: 'iRobot India',
        costPrice: 35000,
        minSellingPrice: 55000,
        maxSellingPrice: 65000,
        quantity: 3,
        expiryDate: null
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(dummyProducts);
        observer.complete();
      }, 500); // Simulate network delay
    });
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product, { headers: this.headers });
  }

  update(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product, { headers: this.headers });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.headers });
  }
}
