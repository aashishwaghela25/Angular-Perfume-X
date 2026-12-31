import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BRANDS } from './brands.data';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-allbrands',
  templateUrl: './allbrands.component.html',
  styleUrls: ['./allbrands.component.css'],
})
export class AllbrandsComponent implements OnInit {
  searchText = '';
  products = BRANDS;

  constructor(
    private route: ActivatedRoute,
    private viewportScroller: ViewportScroller,
  ) {}

  ngOnInit(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
    this.route.queryParamMap.subscribe((p) => {
      this.searchText = p.get('q') ?? '';
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value;
  }

  get filterProducts() {
    const search = this.searchText.toLowerCase().trim();

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(search),
    );
  }

  get groupedBrands() {
    const groups = new Map<string, typeof this.products>();

    this.filterProducts.forEach((product) => {
      const letter = product.name.charAt(0).toUpperCase();

      if (!groups.has(letter)) {
        groups.set(letter, []);
      }

      groups.get(letter)!.push(product);
    });

    return Array.from(groups.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([letter, brands]) => ({
        letter,
        brands,
      }));
  }
}
