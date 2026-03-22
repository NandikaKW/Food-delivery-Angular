import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { Order } from '../../core/models/models';

@Component({
    selector: 'app-orders',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './orders.component.html',
    styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit, OnDestroy {
    orders: Order[] = [];
    activeDropdown: string | null = null;
    private routerSubscription: Subscription | null = null;

    constructor(
        private orderService: OrderService,
        private toastService: ToastService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.fetchAllOrders();
        this.routerSubscription = this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => this.fetchAllOrders());
    }

    ngOnDestroy(): void {
        this.routerSubscription?.unsubscribe();
    }

    fetchAllOrders(): void {
        this.orderService.getAllOrders().subscribe({
            next: (response: any) => {
                if (response?.success && response.data) {
                    this.orders = response.data;
                }
            },
            error: () => {
                this.toastService.error('Error loading orders');
            }
        });
    }

    toggleDropdown(orderId: string): void {
        this.activeDropdown = this.activeDropdown === orderId ? null : orderId;
    }

    updateOrderStatus(orderId: string, status: string): void {
        this.orderService.updateStatus(orderId, status).subscribe({
            next: (response: any) => {
                if (response.success) {
                    const order = this.orders.find(o => o._id === orderId);
                    if (order) order.status = status;
                    this.toastService.success('Order status updated');
                    this.activeDropdown = null;
                }
            },
            error: () => this.toastService.error('Error updating status')
        });
    }

    statusHandler(event: Event, orderId: string): void {
        const status = (event.target as HTMLSelectElement).value;
        this.updateOrderStatus(orderId, status);
    }

    getStatusClass(status: string): string {
        return status.replace(/\s+/g, '-');
    }

    getOrderItemsSummary(order: Order): string {
        return order.items.map(item => `${item.name} x ${item.quantity}`).join(', ');
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (!(event.target as HTMLElement).closest('.dropdown-container')) {
            this.activeDropdown = null;
        }
    }
}