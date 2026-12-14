import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BrandpageComponent } from './brandpage/brandpage.component';

@NgModule({
  declarations: [
    BrandpageComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    BrandpageComponent
  ]
})
export class AllbrandsModule {}