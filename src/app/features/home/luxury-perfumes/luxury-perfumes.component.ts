import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { CartService } from 'src/app/core/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-luxury-perfumes',
  templateUrl: './luxury-perfumes.component.html',
  styleUrls: ['./luxury-perfumes.component.css'],
})
export class LuxuryPerfumesComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.productService.getFeaturedProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.log('API error:', err);
      },
    });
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
