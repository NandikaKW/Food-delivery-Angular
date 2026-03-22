import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';

@Component({
    selector: 'app-verify',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './verify.component.html',
    styleUrls: ['./verify.component.css']
})
export class VerifyComponent implements OnInit {
    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private orderService: OrderService
    ) { }

    ngOnInit(): void {
        this.route.queryParams.subscribe(params => {
            const success = params['success'];
            const orderId = params['orderId'];

            if (success && orderId) {
                this.verifyPayment(success, orderId);
            } else {
                this.router.navigate(['/']);
            }
        });
    }

    verifyPayment(success: string, orderId: string): void {
        this.orderService.verifyPayment(success, orderId).subscribe({
            next: (response) => {
                if (response.success) {
                    this.router.navigate(['/myorders']);
                } else {
                    this.router.navigate(['/']);
                }
            },
            error: () => {
                this.router.navigate(['/']);
            }
        });
    }
}
