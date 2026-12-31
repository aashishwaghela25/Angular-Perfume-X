import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  _id?: string;
  name: string;
  brand: string;
  image?: string;
  price: number;

  discount?: {
    '100ml': number;
    '50ml': number;
  };

  selectedSize?: '100ml' | '50ml';
  description?: string;
  category?: string;
  productType?: string;
  subCategory?: string;
  quantity?: number;
  isFeatured?: boolean;
}

export interface ProductResponse {
  success: boolean;
  data: Product;
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  data: Product[];
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api/products';

  constructor(private http: HttpClient) {}

  // GET ALL PRODUCTS
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // GET PRODUCTS BY CATEGORY
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.apiUrl}/category/${encodeURIComponent(category)}`,
    );
  }

  // GET FEATURED PRODUCTS
  getFeaturedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/featured`);
  }

  // GET PRODUCTS BY BRAND
  getProductsByBrand(brand: string): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(
      `${this.apiUrl}/brand/${encodeURIComponent(brand)}`,
    );
  }

  // GET SINGLE PRODUCT BY ID
  getProductById(id: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/${id}`);
  }

  // GET PRODUCTS BY TYPE
  getProductsByType(type: string): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.apiUrl}/type/${encodeURIComponent(type)}`,
    );
  }

  // GET ALL BODY CARE PRODUCTS
  getAllBodyCareProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/bathandbodycare`);
  }

  // GET ALL CANDLES PRODUCTS
  getAllCandlesProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/homefragrance`);
  }
}
