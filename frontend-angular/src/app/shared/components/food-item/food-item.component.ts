import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';

@Component({
    selector: 'app-food-item',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './food-item.component.html',
    styleUrls: ['./food-item.component.css']
})
export class FoodItemComponent {
    @Input() id!: string;
    @Input() name!: string;
    @Input() price!: number;
    @Input() description!: string;
    @Input() image!: string;

    constructor(public cartService: CartService) { }

    addToCart(): void {
        this.cartService.addToCart(this.id);
    }

    removeFromCart(): void {
        this.cartService.removeFromCart(this.id);
    }
}
