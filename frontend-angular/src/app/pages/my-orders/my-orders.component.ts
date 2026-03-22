import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { CartService } from '../../core/services/cart.service';
import { Order } from '../../core/models/models';
import { Router } from '@angular/router';

@Component({
    selector: 'app-my-orders',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './my-orders.component.html',
    styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
    data: Order[] = [];

    constructor(
        private orderService: OrderService,
        private cartService: CartService,
        private router: Router
    ) { }

    ngOnInit(): void {
        if (this.cartService.token()) {
            this.fetchOrders();
        }
    }

    fetchOrders(): void {
        this.orderService.getUserOrders().subscribe({
            next: (response) => {
                if (response.data) {
                    this.data = response.data;
                }
            },
            error: (err) => {
                console.error('Error fetching orders:', err);
            }
        });
    }

    getOrderItemsSummary(order: Order): string {
        return order.items.map((item, index) => {
            if (index === order.items.length - 1) {
                return item.name + " x " + item.quantity;
            } else {
                return item.name + " x " + item.quantity + ", ";
            }
        }).join('');
    }

    navigateToHome(): void {
        this.router.navigate(['/']);
    }
}
