import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrackOrderComponent } from './track-order/track-order.component';
import { FormsModule } from '@angular/forms'; 

@NgModule({
  declarations: [TrackOrderComponent],
  imports: [CommonModule,FormsModule],
})
export class OrdersModule {}
