import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScentedcandlesComponent } from './scentedcandles/scentedcandles.component';
import { RoomsprayComponent } from './roomspray/roomspray.component';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    ScentedcandlesComponent,
    RoomsprayComponent
  ],
  imports: [
    CommonModule,
    AppRoutingModule,
    RouterModule
]
})
export class HomefragranceModule { }
