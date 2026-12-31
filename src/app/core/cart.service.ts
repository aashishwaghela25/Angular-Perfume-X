import { Injectable } from '@angular/core';
import { Product } from './product.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<Product[]>(
    JSON.parse(localStorage.getItem('cartItems') || '[]'),
  );

  cartItems$ = this.cartItemsSubject.asObservable();
  cartCount$ = new BehaviorSubject<number>(this.cartItemsSubject.value.length);

  private saveCart(items: Product[]): void {
    localStorage.setItem('cartItems', JSON.stringify(items));

    this.cartItemsSubject.next(items);

    this.cartCount$.next(items.length);
  }

  //add product
  addToCart(product: Product) {
    const currentItems = this.cartItemsSubject.value;

    const updatedItems = [...currentItems, product];

    this.saveCart(updatedItems);
  }

  //get cart products
  getCartItems(): Product[] {
    return this.cartItemsSubject.value;
  }

  updateProductSize(index: number, size: '100ml' | '50ml'): void {
    const updatedItems = [...this.cartItemsSubject.value];

    updatedItems[index] = {
      ...updatedItems[index],
      selectedSize: size,
    };

    this.saveCart(updatedItems);
  }

  //remove product
  removeFromCart(index: number) {
    const updatedItems = [...this.cartItemsSubject.value];

    updatedItems.splice(index, 1);

    this.saveCart(updatedItems);
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
    localStorage.removeItem('cartItems');
  }
}
