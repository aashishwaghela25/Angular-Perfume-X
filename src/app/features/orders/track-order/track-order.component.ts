import { Component } from '@angular/core';

@Component({
  selector: 'app-track-order',
  templateUrl: './track-order.component.html',
  styleUrls: ['./track-order.component.css'],
})
export class TrackOrderComponent {
  orderToken = '';
  savedOrderToken = '';

  customerName = '';
  orderStatus = 'Order Placed';

  orderFound = false;
  errormessage = '';

  trackOrder(): void {
    this.errormessage = '';
    this.orderFound = false;

    const savedToken = localStorage.getItem('orderToken');

    // Check empty tracking number
    if (!this.orderToken.trim()) {
      this.errormessage = 'Please Enter Your Order Tracking Number.';
      return;
    }

    // Compare tracking numbers
    if (
      savedToken &&
      this.orderToken.trim().toUpperCase() === savedToken.trim().toUpperCase()
    ) {
      this.savedOrderToken = savedToken;

      const user = JSON.parse(localStorage.getItem('user') || '{}');

      this.customerName = user.name || 'Customer';

      this.orderStatus = 'Order Placed';
      this.orderFound = true;

    } else {
      this.errormessage =
        'Invalid Order ID! Please check your tracking number.';
    }
  }
}