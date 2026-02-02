import { Component } from '@angular/core';
import { ContactsService } from '../contacts.service';
import { Router } from '@angular/router';
import { Contact, NewContact } from '../models/types';


/**
 * ContactNewComponent is responsible for creating a new contact.
 * Provides a form interface for entering contact details and submitting a new contact.
 */
@Component({
  selector: 'app-contact-new',
  templateUrl: './contact-new.component.html',
  styleUrls: ['./contact-new.component.css']
})

export class ContactNewComponent {
  name!: string;
  surname!: string;
  lastname!:string;
  telephone!: string;
  city!: string;
  email!: string;
  product_type!: string;

  isLoading = false;
  errorMessage = '';
  /**
   * Constructor for ContactNewComponent.
   * Initializes the component with the service for contacting operations and the router for navigation purposes.
   * 
   * @param {ContactsService} contactService Service to interact with contacts.
   * @param {Router} router Angular router for navigating between pages.
   */
  constructor(
    private contactService: ContactsService,
    private router: Router
  ){}

  /**
   * Lifecycle hook that runs when the component initializes.
   * Currently empty but reserved for future use.
   */
  ngOnInit(): void{
  }
/**
   * Method to create a new contact.
   * Constructs a contact object with the provided details and submits it through the contact service.
   * Then navigates back to the contacts page.
   */
  newContact(): void{
    this.isLoading = true;
    this.errorMessage = '';

    const contact: NewContact = {
      name: this.name,
      surname: this.surname,
      telephone: this.telephone,
      city: this.city,
      email: this.email,
      product_type: this.product_type
    };
    this.contactService.newContact(contact).subscribe({
      next: () => {
        this.router.navigate(['/contacts']);
      },
      error: (err) => {
        console.error('Error creating contact:', err);
        this.errorMessage = 'No se pudo crear el contacto. Inténtalo de nuevo.';
        this.isLoading = false;
      }
    });
  }
 /**
   * Method to cancel the insertion process.
   * Navigates back to the contacts page without saving the new contact.
   */
  cancelInsert(): void {
    this.router.navigate(['/contacts']);
  }
}
