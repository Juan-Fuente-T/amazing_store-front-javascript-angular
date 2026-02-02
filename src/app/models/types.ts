/**
 * Core domain types for Industrial Control Center
 */

// ============================================
// Contact/Supplier types
// ============================================

export interface Contact {
    id?: number;
    name: string;
    surname: string;
    telephone: string;
    city: string;
    email: string;
    product_type: string;
}

// ============================================
// Product types
// ============================================

export interface Product {
    id?: number;
    name: string;
    stock: number;
    price: number;
    active: boolean;
    date_added: Date | string;
    product_type: string;
    contact_id: number;
}

// ============================================
// Combined/Report types
// ============================================

export interface ContactProduct {
    contactName: string;
    contactSurname: string;
    productName: string;
    productStock: number;
}

// ============================================
// Utility types
// ============================================

/** Contact without id, used for creation */
export type NewContact = Omit<Contact, 'id'>;

/** Product without id, used for creation */
export type NewProduct = Omit<Product, 'id'>;