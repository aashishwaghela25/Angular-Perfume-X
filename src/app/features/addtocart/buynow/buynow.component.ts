import { JsonPipe, ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/core/cart.service';
import { Product } from 'src/app/core/product.service';
import { AuthService } from '../../../core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-buynow',
  templateUrl: './buynow.component.html',
  styleUrls: ['./buynow.component.css'],
})
export class BuynowComponent implements OnInit {
  product: Product[] = [];
  user: any = {
    name: '',
    email: '',
    mobile: '',
  };
  loading = true;
  error = '';

  constructor(
    private cartService: CartService,
    private viewportScroller: ViewportScroller,
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);

    this.loadCartProduct();

    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }

    this.auth.getProfile().subscribe({
      next: (res) => {
        this.user = res.user ?? res;

        localStorage.setItem('user', JSON.stringify(this.user));

        this.loading = false;
      },
      error: (err) => {
        console.log('STATUS:', err.status, 'URL:', err.url, 'BODY:', err.error);

        this.loading = false;

        if (err.status === 401 || err.status === 403) {
          console.log('Please login again. Invalid or expired token.');
        } else {
          this.error = 'Could not load profile. Please try again.';
        }
      },
    });
  }

  get initials(): string {
    if (!this.user?.name) return '';
    return this.user.name
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  loadCartProduct(): void {
    this.product = this.cartService.getCartItems();

    console.log('Checkout Products:', this.product);
  }

  getDiscount(product: Product): number {
    if (product.selectedSize === '100ml') {
      return product.discount?.['100ml'] ?? 20;
    }

    return product.discount?.['50ml'] ?? 35;
  }

  getDiscountPrice(product: Product): number {
    const discount = this.getDiscount(product);

    return product.price - (product.price * discount) / 100;
  }

  getSubtotal() {
    return this.product.reduce((total, p) => {
      return total + this.getDiscountPrice(p);
    }, 0);
  }

  removeItem(index: number) {
    this.cartService.removeFromCart(index);
    this.product = this.cartService.getCartItems();
  }

  confirmOrderBtn(): void {
    if (this.product.length === 0) {
      alert('Your cart is empty!');
    }

    //generate token for track order
    const orderToken = 'PX' + Date.now().toString().slice(-8);

    localStorage.setItem('orderToken', orderToken);

    alert(`🎉 ${this.user.name} Your Order Placed Successfully!
    Thank you for shopping with PerfumeX!
    Your Order Tracking Number is: ${orderToken}
    Please save this number to track your order. `);

    this.cartService.clearCart();

    this.product = [];

    this.router.navigate(['/track-order']);
  }
}
