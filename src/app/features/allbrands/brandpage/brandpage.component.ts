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
  filteredProducts: Product[] = [];

  selectedGender: string = 'All';

  databaseBrand: string = '';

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

      // FIND BRAND FROM BRANDS DATA
      const brand = BRANDS.find(
        (b) => b.link === '/allbrands/' + this.brandSlug,
      );

      if (!brand) {
        this.router.navigate(['/not-found']);
        return;
      }

      this.brandName = brand.name;

      this.databaseBrand = this.getDatabaseBrand(this.brandSlug);

      console.log('Brand Slug:', this.brandSlug);
      console.log('Brand Name:', this.brandName);
      console.log('Database Brand:', this.databaseBrand);

      this.productService.getProductsByBrand(this.databaseBrand).subscribe({
        next: (response) => {
          console.log('Brand API Response:', response);

          this.products = response.data || [];

          console.log('Brand Products:', this.products);

          this.filterGender();
        },

        error: (error) => {
          console.error('Error fetching brand products:', error);

          this.products = [];
          this.filteredProducts = [];
        },
      });
    });
  }

  // CONVERT BRAND SLUG INTO DATABASE NAME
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
      `Brand: ${product.brand} | Name: ${product.name} added to cart successfully!`,
    );

    this.router.navigate(['/cart']);
  }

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
}
