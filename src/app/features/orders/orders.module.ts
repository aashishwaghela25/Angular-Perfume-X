import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyOrderComponent } from './my-order/my-order.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { TrackOrderComponent } from './track-order/track-order.component';

@NgModule({
  declarations: [
    MyOrderComponent,
    OrderDetailsComponent,
    TrackOrderComponent
  ],
  imports: [CommonModule],
})
export class OrdersModule {}
