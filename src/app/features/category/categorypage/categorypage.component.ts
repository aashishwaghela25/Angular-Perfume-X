import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { ProductService, Product } from 'src/app/core/product.service';
import { CartService } from 'src/app/core/cart.service';

@Component({
  selector: 'app-categorypage',
  templateUrl: './categorypage.component.html',
  styleUrls: ['./categorypage.component.css'],
})
export class CategorypageComponent implements OnInit {
  categoryName: string = '';
  product: Product[] = [];
  searchText: string = '';

  currentPage: number = 1;
  itemsPerPage: number = 8;

  constructor(
    private route: ActivatedRoute,
    private viewportScroller: ViewportScroller,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);

    this.route.paramMap.subscribe((params) => {
      this.categoryName = params.get('categoryName') || '';
      this.searchText = '';
      this.currentPage = 1;
      this.loadProducts();
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value;
    this.currentPage = 1;
  }

  
  get filteredProducts(): Product[] {
    const search = this.searchText.toLowerCase().trim();

    return this.product.filter((p) =>
      p.name.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search)
    );
  }

  
  loadProducts(): void {
    this.productService.getProductsByCategory(this.categoryName).subscribe({
      next: (data) => {
        this.product = [...data].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        this.currentPage = 1;
      },
      error: (error) => {
        console.error('Error loading category products:', error);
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
      `Brand: ${product.brand} Name: ${product.name} added to cart successfully!`
    );

    this.router.navigate(['/cart']);
  }

  
  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  
  get paginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredProducts.slice(
      startIndex,
      startIndex + this.itemsPerPage
    );
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}