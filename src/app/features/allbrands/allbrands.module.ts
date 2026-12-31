import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BrandpageComponent } from './brandpage/brandpage.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    BrandpageComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  exports: [
    BrandpageComponent
  ]
})
export class AllbrandsModule {}