import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Contact } from './models/types';

/**
 * Service for managing contact operations via HTTP.
 * Provides CRUD operations for contacts.
 */
@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  private readonly baseUrl = `${environment.apiUrl}/contacts`;

  constructor(private http: HttpClient) { }

  getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${this.baseUrl}/getAll`);
  }

  getContact(id: number): Observable<Contact> {
    return this.http.post<Contact>(`${this.baseUrl}/get`, { id });
  }

  updateContact(contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${this.baseUrl}/update`, contact);
  }

  newContact(contact: Omit<Contact, 'id'>): Observable<Contact> {
    return this.http.post<Contact>(`${this.baseUrl}/add`, contact);
  }

  deleteContact(id: number): Observable<number> {
    return this.http.delete<number>(`${this.baseUrl}/delete`, { body: { id } });
  }
}
