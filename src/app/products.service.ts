import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Product } from './models/types';
import { NumberCardModule } from '@swimlane/ngx-charts';


/**
 * Service for managing product operations via HTTP.
 * Provides CRUD operations for products.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly baseUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/getAll`);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/get`, { id });
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/update`, product);
  }

  newProduct(product: Product): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.baseUrl}/add`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/delete`, { body: { id } });
  }
}