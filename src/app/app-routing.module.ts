import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { ContactHomeComponent } from './contact-home/contact-home.component';
// import { ProductHomeComponent } from './product-home/product-home.component';
// import { ContactDetailComponent } from './contact-detail/contact-detail.component';
// import { ProductDetailComponent } from './product-detail/product-detail.component';
// import { ContactUpdateComponent } from './contact-update/contact-update.component';
// import { ProductUpdateComponent } from './product-update/product-update.component';
// import { ContactNewComponent } from './contact-new/contact-new.component';
// import { ProductNewComponent } from './product-new/product-new.component';
import { ChartsComponent } from './charts/charts.component';
import { ContactModule } from './contact.module';
import { ProductModule } from './product.module';
console.log("PRODUCT MODULE: ", ProductModule);
console.log("CONTACT MODULE: ", ContactModule);
const routes: Routes = [
  {path: '', component: ChartsComponent},
  { path: 'contacts', loadChildren: () => import('./contact.module').then(m => m.ContactModule) },
{ path: 'products', loadChildren: () => import('./product.module').then(m => m.ProductModule) },
  // {path: 'contacts', component: ContactHomeComponent},
  // {path: 'products', component: ProductHomeComponent},
  // {path: 'contact/new', component: ContactNewComponent},
  // {path: 'product/new', component: ProductNewComponent},
  // {path: 'contact/:id', component: ContactDetailComponent},
  // {path: 'product/:id', component: ProductDetailComponent},
  // {path: 'contact/edit/:id', component: ContactUpdateComponent},
  // {path: 'product/edit/:id', component: ProductUpdateComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
