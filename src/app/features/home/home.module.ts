import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { HomeComponent } from './home.component';
import { SliderComponent } from './slider/slider.component';
import { LuxuryPerfumesComponent } from './luxury-perfumes/luxury-perfumes.component';
import { FeaturesBarComponent } from './features-bar/features-bar.component';
import { ShopByCategoryComponent } from './shop-by-category/shop-by-category.component';
import { AdvCandlesComponent } from './adv-candles/adv-candles.component';
import { AdvBodycareComponent } from './adv-bodycare/adv-bodycare.component';


@NgModule({
  declarations: [
    HomeComponent,
    SliderComponent,
    LuxuryPerfumesComponent,
    FeaturesBarComponent,
    ShopByCategoryComponent,
    AdvCandlesComponent,
    AdvBodycareComponent,
  ],
  imports: [CommonModule, RouterModule],
  exports: [HomeComponent],
})
export class HomeModule {}