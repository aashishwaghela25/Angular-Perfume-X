import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adv-candles',
  templateUrl: './adv-candles.component.html',
  styleUrls: ['./adv-candles.component.css'],
})
export class AdvCandlesComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.productService.getAllCandlesProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data
          .filter(
            (product) =>
              product.productType === 'Home Fragrance' && product.isFeatured,
          )
          .slice(0, 8);
      },
      error: (error) => {
        console.error('Error fetching home fragrance products:', error);
      },
    });
  }
}
