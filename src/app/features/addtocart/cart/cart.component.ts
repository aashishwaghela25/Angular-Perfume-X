import { ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/core/cart.service';
import { Product } from 'src/app/core/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  product: Product[] = [];

  constructor(
    private cartService: CartService,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
    this.product = this.cartService.getCartItems();

    this.product.forEach((p, i) => {
      if (!p.selectedSize) {
        this.cartService.updateProductSize(i, '100ml');
      }
    });
    this.product = this.cartService.getCartItems();
  }

  changeSize(index: number, size: '100ml' | '50ml'): void {
    this.cartService.updateProductSize(index, size);
    this.product = this.cartService.getCartItems();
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
}
