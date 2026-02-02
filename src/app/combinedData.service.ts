import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export interface ContactProduct {
  contactName: string;
  contactSurname: string;
  productName: string;
  productStock: number;
}

/**
 * Service for fetching combined contact-product data.
 */
@Injectable({
  providedIn: 'root',
})
export class CombinedDataService {
  private readonly baseUrl = `${environment.apiUrl}/combined-data`;

  constructor(private http: HttpClient) {}

  getContactProducts(): Observable<ContactProduct[]> {
    return this.http.get<ContactProduct[]>(`${this.baseUrl}/contact-products`);
  }
}
