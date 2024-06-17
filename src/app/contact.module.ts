import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactHomeComponent } from "./contact-home/contact-home.component";
import { ContactDetailComponent } from "./contact-detail/contact-detail.component";
import { ContactNewComponent } from "./contact-new/contact-new.component";
import { ContactUpdateComponent } from "./contact-update/contact-update.component";
import { ContactDeleteComponent } from "./contact-delete/contact-delete.component";
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { HttpClientModule } from '@angular/common/http';
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatFormFieldModule } from '@angular/material/form-field';

@NgModule({
    declarations: [
        ContactHomeComponent,
        ContactDetailComponent,
        ContactNewComponent,
        ContactUpdateComponent,
        ContactDeleteComponent
    ],
    imports: [
        CommonModule,
        MatTableModule,
        HttpClientModule,
        MatToolbarModule,
        MatButtonModule,
        MatCardModule,
        MatIconModule,
        FormsModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSlideToggleModule,
        ReactiveFormsModule,
        MatCheckboxModule,
        MatDialogModule,
        NgxChartsModule,
        MatFormFieldModule   
    ],
    exports: [
      ContactHomeComponent,
      ContactDetailComponent,
      ContactNewComponent,
      ContactUpdateComponent,
      ContactDeleteComponent
    ]
})
export class ContactModule { }