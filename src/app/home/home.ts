import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './home.html',
    styleUrls: ['./home.css']
})
export class Home implements OnInit {
    featuredProducts: any[] = [];

    constructor(private api: Apiservice) { }

    ngOnInit() {
        this.api.getProduct().subscribe((res: any) => {
            // Get first 4 products for "Trending" section
            if (res && res.products) {
                // Sort by rating (descending) to simulate "Trending"
                this.featuredProducts = res.products.sort((a: any, b: any) => b.rating - a.rating).slice(0, 4);
            }
        });
    }
}
