import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CartComponent } from './cart/cart.component';
import { BuynowComponent } from './buynow/buynow.component';

@NgModule({
  declarations: [
    CartComponent,
    BuynowComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class AddtocartModule {}