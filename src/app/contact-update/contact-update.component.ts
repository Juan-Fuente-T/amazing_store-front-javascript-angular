import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactsService } from '../contacts.service';
import { Contact } from '../models/types';

/**
 * ContactUpdateComponent is responsible for updating existing contacts.
 * Provides a form interface for editing contact details and submitting the updated contact.
 */
@Component({
  selector: 'app-contact-update',
  templateUrl: './contact-update.component.html',
  styleUrls: ['./contact-update.component.css']
})
export class ContactUpdateComponent implements OnInit{
   /**
   * Object holding the contact data to be updated.
   */
  contact: Contact | null = null;
  isLoading = false;
  isSaving = false;
  errorMessage = '';
  /**
   * Constructor for ContactUpdateComponent.
   * Initializes the component with the service for contacting operations,
   * the route parameters for identifying the contact to update,
   * and the router for navigation purposes.
   * 
   * @param {ContactsService} contactsService Service to interact with contacts.
   * @param {ActivatedRoute} route Route parameters for accessing the contact ID.
   * @param {Router} router Angular router for navigating between pages.
   */
  constructor(
    private contactsService: ContactsService,
    private route: ActivatedRoute,
    private router: Router
  ) { }
/**
   * Lifecycle hook that runs when the component initializes.
   * Fetches the contact data based on the route parameter and assigns it to the component.
   */
  ngOnInit(): void{
    this.isLoading = true;
    const id = Number(this.route.snapshot.params['id']);

    this.contactsService.getContact(id).subscribe({
      next: (data) => {
        this.contact = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading contact:', err);
        this.errorMessage = 'No se pudo cargar el contacto.';
        this.isLoading = false;
      }
    });
  }

  /**
   * Method to update the contact.
   * Calls the service to update the contact with the current data and navigates to the detail view of the updated contact.
   */
  updateContact(): void {
    if (!this.contact) return;

    this.isSaving = true;
    this.contactsService.updateContact(this.contact).subscribe({
      next: () => {
        this.navigateToDetail();
      },
      error: (err) => {
        console.error('Error updating contact:', err);
        this.errorMessage = 'No se pudo actualizar el contacto.';
        this.isSaving = false;
      }
    });
  }
  /**
   * Method to cancel changes and navigate back to the contact list.
   * Optionally, could redirect to another relevant page instead of the contact list.
   */
  cancelChange(){
    // this.router.navigate(['/contacts']);
    this.navigateToDetail();
  }
  /**
   * Helper method to navigate to the detailed view of the contact.
   * Uses the contact ID from the route parameters to construct the URL.
   */
  navigateToDetail(): void{
    this.router.navigate(['/contact', this.route.snapshot.params['id']]);
  }
}
