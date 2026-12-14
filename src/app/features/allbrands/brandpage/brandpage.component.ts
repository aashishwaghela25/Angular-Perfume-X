import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BRANDS } from '../brands.data';
import { ProductService, Product } from 'src/app/core/product.service';
import { ViewportScroller } from '@angular/common';
import { CartService } from 'src/app/core/cart.service';

@Component({
  selector: 'app-brandpage',
  templateUrl: './brandpage.component.html',
  styleUrls: ['./brandpage.component.css'],
})
export class BrandpageComponent implements OnInit {
  brandName = '';
  brandSlug = '';
  products: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);

    this.route.paramMap.subscribe((params) => {
      this.brandSlug = params.get('brand') ?? '';

      const brand = BRANDS.find(
        (b) => b.link === '/allbrands/' + this.brandSlug,
      );

      if (!brand) {
        this.router.navigate(['/not-found']);
        return;
      }

      this.brandName = brand.name;

      const databaseBrand = this.getDatabaseBrand(this.brandSlug);

      console.log('Brand Slug:', this.brandSlug);
      console.log('Brand Name:', this.brandName);
      console.log('Database Brand:', databaseBrand);

      this.productService.getProductsByBrand(databaseBrand).subscribe({
        next: (data) => {
          this.products = data;
          console.log('Brand Products:', this.products);
        },
        error: (err) => {
          console.error('Brand products error:', err);
        },
      });
    });
  }

  getDatabaseBrand(slug: string): string {
    return slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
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
