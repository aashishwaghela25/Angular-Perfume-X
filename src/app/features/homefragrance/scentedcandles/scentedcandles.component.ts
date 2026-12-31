import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { CartService } from 'src/app/core/cart.service';
import { Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-scentedcandles',
  templateUrl: './scentedcandles.component.html',
  styleUrls: ['./scentedcandles.component.css'],
})
export class ScentedcandlesComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);

    this.loadScentedCandles();
  }

  // GET SCENTED CANDLES PRODUCTS
  loadScentedCandles(): void {
    this.productService.getAllCandlesProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data.filter(
          (product) =>
            product.subCategory?.trim().toLowerCase() === 'scented candles',
        );

        this.filteredProducts = [...this.products];

        console.log('Scented Candles Products:', this.products);
      },

      error: (error) => {
        console.log('Error fetching Scented Candles product:', error);

        this.products = [];
        this.filteredProducts = [];
      },
    });
  }

  // GET DISCOUNT PRICE
  getDiscountPrice(product: Product): number {
    const discount = product.discount?.['100ml'] || 20;

    return product.price - (product.price * discount) / 100;
  }

  // GET DISCOUNT
  getDiscount(product: Product): number {
    return product.discount?.['100ml'] || 20;
  }

  // ADD TO CART
  cart(product: Product): void {
    this.cartService.addToCart(product);

    alert(
      `Brand: ${product.brand} | Name: ${product.name} added to cart successfully!`,
    );

    this.router.navigate(['/cart']);
  }
}
