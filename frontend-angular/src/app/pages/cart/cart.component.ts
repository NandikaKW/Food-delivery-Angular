import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cart.component.html',
    styleUrls: ['./cart.component.css']
})
export class CartComponent {
    constructor(
        public cartService: CartService,
        private router: Router
    ) { }

    removeFromCart(itemId: string): void {
        this.cartService.removeFromCart(itemId);
    }

    checkout(): void {
        this.router.navigate(['/order']);
    }

    navigateToHome(): void {
        this.router.navigate(['/']);
    }
}
