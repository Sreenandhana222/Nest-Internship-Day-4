import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './cart.html',
    styleUrls: ['./cart.css']
})
export class Cart {
    // Dummy cart data for display
    cartItems = [
        {
            id: 1,
            title: "Essence Mascara Lash Princess",
            price: 9.99,
            quantity: 1,
            image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        },
        {
            id: 2,
            title: "Eyeshadow Palette with Mirror",
            price: 19.99,
            quantity: 2,
            image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
        }
    ];

    get subtotal(): number {
        return this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    }

    get tax(): number {
        return this.subtotal * 0.1;
    }

    get total(): number {
        return this.subtotal + this.tax;
    }
}
