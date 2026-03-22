import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { FoodItemComponent } from '../food-item/food-item.component';

@Component({
    selector: 'app-food-display',
    standalone: true,
    imports: [CommonModule, FoodItemComponent],
    templateUrl: './food-display.component.html',
    styleUrls: ['./food-display.component.css']
})
export class FoodDisplayComponent {
    @Input() category: string = 'All';

    constructor(public cartService: CartService) { }

    hasItemsInCategory(): boolean {
        if (this.category === 'All') {
            return this.cartService.foodList().length > 0;
        }
        return this.cartService.foodList().some(item => item.category === this.category);
    }
}
