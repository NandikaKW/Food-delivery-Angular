import { Component, OnInit, EffectRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { Address } from '../../core/models/models';

@Component({
    selector: 'app-place-order',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './place-order.component.html',
    styleUrls: ['./place-order.component.css']
})
export class PlaceOrderComponent {
    data: Address = {
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zipcode: '',
        country: '',
        phone: ''
    };

    constructor(
        public cartService: CartService,
        private orderService: OrderService,
        private toastService: ToastService,
        private router: Router
    ) {
        // Determine redirect using an effect
        effect(() => {
            const token = this.cartService.token();
            const totalAmount = this.cartService.totalCartAmount();

            if (!token || totalAmount === 0) {
                this.router.navigate(['/cart']);
            }
        });
    }

    placeOrder(event: Event): void {
        event.preventDefault();

        let orderItems: any[] = [];
        const foods = this.cartService.foodList();
        const cart = this.cartService.cartItems();

        foods.map((item) => {
            if (cart[item._id] > 0) {
                let itemInfo = { ...item, quantity: cart[item._id] };
                orderItems.push(itemInfo);
            }
        });

        const amount = this.cartService.totalCartAmount() + 2;

        this.orderService.placeOrder(this.data, orderItems, amount).subscribe({
            next: (response) => {
                if (response.success && response.session_url) {
                    window.location.replace(response.session_url);
                } else {
                    this.toastService.error('Error placing order');
                }
            },
            error: (err) => {
                this.toastService.error('Error: ' + err.message);
            }
        });
    }
}
