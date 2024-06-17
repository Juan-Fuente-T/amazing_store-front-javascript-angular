import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { ProductHomeComponent } from "./product-home/product-home.component";
import { ProductDetailComponent } from "./product-detail/product-detail.component";
import { ProductNewComponent } from "./product-new/product-new.component";
import { ProductUpdateComponent } from "./product-update/product-update.component";
import { ProductDeleteComponent } from "./product-delete/product-delete.component";
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { HttpClientModule } from '@angular/common/http';
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
// import { localeEs } from '@angular/common/locales/es';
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
        ProductHomeComponent,
        ProductDetailComponent,
        ProductNewComponent,
        ProductUpdateComponent,
        ProductDeleteComponent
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
        ProductHomeComponent,
        ProductDetailComponent,
        ProductNewComponent,
        ProductUpdateComponent,
        ProductDeleteComponent
    ]
})

export class ProductModule { }