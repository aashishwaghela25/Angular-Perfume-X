import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { CartService } from 'src/app/core/cart.service';
import { Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';


@Component({
  selector: 'app-bodylotion',
  templateUrl: './bodylotion.component.html',
  styleUrls: ['./bodylotion.component.css'],
})
export class BodylotionComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  selectedGender: string = 'All';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);

    this.loadBodyLotionProducts();
  }

  // GET BODY LOTION PRODUCTS
  loadBodyLotionProducts(): void {
    this.productService.getAllBodyCareProducts().subscribe({
      next: (data: Product[]) => {
        // Filter only Body Lotion products
        this.products = data.filter(
          (product) =>
            product.subCategory?.trim().toLowerCase() === 'body lotion',
        );

        console.log('Body Lotion Products:', this.products);

        // Initially show all products
        this.filterGender();
      },

      error: (error) => {
        console.error('Error fetching Body Lotion products:', error);

        this.products = [];
        this.filteredProducts = [];
      },
    });
  }

  // FILTER PRODUCTS BY GENDER
  filterGender(gender: string = 'All'): void {
    this.selectedGender = gender;

    if (gender === 'All') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(
        (product) =>
          product.category?.trim().toLowerCase() ===
          gender.trim().toLowerCase(),
      );
    }

    console.log('Selected Gender:', this.selectedGender);
    console.log('Total Products:', this.products.length);
    console.log('Filtered Products:', this.filteredProducts.length);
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
