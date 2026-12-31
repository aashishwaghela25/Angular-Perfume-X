import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/core/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adv-bodycare',
  templateUrl: './adv-bodycare.component.html',
  styleUrls: ['./adv-bodycare.component.css'],
})
export class AdvBodycareComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productService.getAllBodyCareProducts().subscribe({
      next: (data: Product[]) => {
        this.products = data
          .filter(
            (product) =>
              product.productType === 'Bath And Body Care' &&
              product.isFeatured
          )
          .slice(0, 6);
      },
      error: (error) => {
        console.error('Error fetching Bath & Body Care products:', error);
      },
    });
  } 
}