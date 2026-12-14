import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/core/cart.service';
import { ProductService, Product } from 'src/app/core/product.service';

@Component({
  selector: 'app-viewproductdetails',
  templateUrl: './viewproductdetails.component.html',
  styleUrls: ['./viewproductdetails.component.css'],
})
export class ViewproductdetailsComponent implements OnInit {
  product: Product | null = null;
  loading = true;

  selectedSize: '100ml' | '50ml' = '100ml';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.productService.getProductById(id).subscribe({
        next: (response) => {
          this.product = response.data;
          this.loading = false;

          console.log('Product Details:', this.product);
        },

        error: (error) => {
          console.log('API Error:', error);
          this.loading = false;
        },
      });
    } else {
      this.loading = false;
    }
  }

  getDiscount(product: Product): number {
    if (this.selectedSize === '100ml') {
      return product.discount?.['100ml'] ?? 20;
    }

    return product.discount?.['50ml'] ?? 35;
  }

  getDiscountPrice(product: Product): number {
    const discount = this.getDiscount(product);

    return product.price - (product.price * discount) / 100;
  }

  cart(product: Product) {
    const cartProduct = {
      ...product,
      selectedSize: this.selectedSize,
      appliedDiscount: this.getDiscount(product),
      finalPrice: this.getDiscountPrice(product),
    };

    this.cartService.addToCart(cartProduct);
    this.router.navigate(['/cart']);
    alert(
      `Brand : ${product.brand} Name : ${product.name} added to cart Successfully !`,
    );
  }
}
