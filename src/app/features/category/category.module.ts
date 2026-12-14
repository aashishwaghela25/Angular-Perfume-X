import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategorypageComponent } from './categorypage/categorypage.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [CategorypageComponent],
  imports: [CommonModule,RouterModule],
})
export class CategoryModule {}
