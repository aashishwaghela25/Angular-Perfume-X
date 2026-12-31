import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BodylotionComponent } from './bodylotion/bodylotion.component';
import { ShowergelComponent } from './showergel/showergel.component';
import { FacecreamComponent } from './facecream/facecream.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [BodylotionComponent, ShowergelComponent, FacecreamComponent],

  imports: [CommonModule, FormsModule, RouterModule],
})
export class BathandbodycareModule {}
