import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { FoodService } from '../../core/services/food.service';
import { ToastService } from '../../core/services/toast.service';
import { FoodItem } from '../../core/models/models';

@Component({
    selector: 'app-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit, OnDestroy {
    list: FoodItem[] = [];
    isLoading = false;
    errorMessage = '';
    private routerSubscription: Subscription | null = null;

    constructor(
        public foodService: FoodService,
        private toastService: ToastService,
        private router: Router,
        private ngZone: NgZone,
        private cdr: ChangeDetectorRef
    ) {
        console.log('ListComponent constructor called');
    }

    ngOnInit(): void {
        console.log('ListComponent ngOnInit called');
        // Fetch data immediately
        this.fetchList();

        // Also listen for router events to refetch when navigating to this component
        this.routerSubscription = this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe((event: any) => {
                console.log('Router event:', event.url);
                if (event.url === '/list' || event.urlAfterRedirects === '/list') {
                    this.fetchList();
                }
            });
    }

    ngOnDestroy(): void {
        if (this.routerSubscription) {
            this.routerSubscription.unsubscribe();
        }
    }

    fetchList(): void {
        console.log('fetchList called, API URL:', this.foodService.getUrl());
        this.isLoading = true;
        this.errorMessage = '';

        this.foodService.getFoodList().subscribe({
            next: (response: any) => {
                console.log('API Response received:', response);
                this.isLoading = false;
                if (response && response.success && response.data) {
                    this.list = response.data;
                    console.log('List updated with', this.list.length, 'items');
                } else {
                    this.errorMessage = 'No data in response';
                    console.error('Response error:', response);
                }
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('HTTP Error:', err);
                this.isLoading = false;
                this.errorMessage = 'Error: ' + (err.message || 'Unknown error');
                this.cdr.detectChanges();
            }
        });
    }

    removeFood(foodId: string): void {
        this.foodService.removeFood(foodId).subscribe({
            next: (response: any) => {
                if (response.success) {
                    this.toastService.success(response.message || 'Food removed successfully');
                    this.fetchList();
                } else {
                    this.toastService.error('Error removing food');
                }
            },
            error: () => {
                this.toastService.error('Error removing food');
            }
        });
    }

    getImageUrl(image: string): string {
        if (!image) return 'assets/upload_area.png';
        return `${this.foodService.getUrl()}/images/${image}`;
    }

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        img.src = 'assets/upload_area.png';
    }
}
