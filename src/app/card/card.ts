import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  products: any[] = [];
  categories: any[] = [];
  filteredProducts: any[] = [];
  activeCategory: string = 'All';

  constructor(private apiservice: Apiservice) { }

  ngOnInit() {
    this.apiservice.getProduct().subscribe((data: any) => {
      this.products = data.products;
      this.filteredProducts = data.products;
    });

    this.apiservice.getCategories().subscribe((data: any) => {
      this.categories = data; // Array of objects {slug, name, url}
    });
  }

  filterCategory(categorySlug: string) {
    this.activeCategory = categorySlug;
    if (categorySlug === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter((p: any) => p.category === categorySlug);
    }
  }
}
