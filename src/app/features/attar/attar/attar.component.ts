import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { CartService } from 'src/app/core/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-attar',
  templateUrl: './attar.component.html',
  styleUrls: ['./attar.component.css'],
})
export class AttarComponent implements OnInit {

  brandName = 'Attar';

  products: Product[] = [];
  selectedGender: string = 'All';
  filteredProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
    this.loadAttarProducts();
  }

  loadAttarProducts(): void {
    this.productService.getProductsByType('Attar').subscribe({
      next: (data: Product[]) => {
        console.log('All Attar Products:', data)
        this.products = data;
        this.filterGender();

        console.log('Attar Products:', data);
      },
      error: (error) => {
        console.error('Error Loading Attar products:', error);
      },
    });
  }

  filterGender(): void {
    if (this.selectedGender === 'All') {
      this.filteredProducts = this.products.slice();
    } else {
      this.filteredProducts = this.products.filter(
        (product) =>
          product.category?.trim().toLowerCase() ===
          this.selectedGender.trim().toLowerCase(),
      );
    }

    console.log('Selected Gender:', this.selectedGender);
    console.log('Total Products:', this.products.length);
    console.log('Filtered Products:', this.filteredProducts.length);
  }

  getDiscountPrice(product: Product): number {
    const discount = product.discount?.['100ml'] || 20;

    return product.price - (product.price * discount) / 100;
  }

  getDiscount(product: Product): number {
    return product.discount?.['100ml'] || 20;
  }

  cart(product: Product): void {
    this.cartService.addToCart(product);
    alert(
      `Brand : ${product.brand} Name : ${product.name} added to cart Successfully !`,
    );
    this.router.navigate(['/cart']);
  }
}
