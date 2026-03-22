import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Food, CartItems, ApiResponse } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private readonly apiUrl = environment.apiUrl;

    // Signals for reactive state management
    private cartItemsSignal = signal<CartItems>({});
    private foodListSignal = signal<Food[]>([]);
    private tokenSignal = signal<string | null>(localStorage.getItem('token'));

    // Public readonly signals
    readonly cartItems = this.cartItemsSignal.asReadonly();
    readonly foodList = this.foodListSignal.asReadonly();
    readonly token = this.tokenSignal.asReadonly();

    // Computed signal for cart total
    readonly totalCartAmount = computed(() => {
        let total = 0;
        const items = this.cartItemsSignal();
        const foods = this.foodListSignal();

        for (const itemId in items) {
            if (items[itemId] > 0) {
                const food = foods.find(f => f._id === itemId);
                if (food) {
                    total += food.price * items[itemId];
                }
            }
        }
        return total;
    });

    constructor(private http: HttpClient) {
        this.loadFoodList();
        this.loadCartFromStorage();
    }

    private loadCartFromStorage(): void {
        const token = localStorage.getItem('token');
        if (token) {
            this.tokenSignal.set(token);
            this.loadCartData(token);
        }
    }

    async loadFoodList(): Promise<void> {
        try {
            const response = await this.http.get<ApiResponse<Food[]>>(`${this.apiUrl}/api/food/list`).toPromise();
            if (response?.data) {
                this.foodListSignal.set(response.data);
            }
        } catch (error) {
            console.error('Error loading food list:', error);
        }
    }

    async loadCartData(token: string): Promise<void> {
        try {
            const response = await this.http.post<{ cartData: CartItems }>(
                `${this.apiUrl}/api/cart/get`,
                {},
                { headers: { token } }
            ).toPromise();
            if (response?.cartData) {
                this.cartItemsSignal.set(response.cartData);
            }
        } catch (error) {
            console.error('Error loading cart data:', error);
        }
    }

    async addToCart(itemId: string): Promise<void> {
        const currentItems = this.cartItemsSignal();
        const newItems = { ...currentItems };

        if (!newItems[itemId]) {
            newItems[itemId] = 1;
        } else {
            newItems[itemId] = newItems[itemId] + 1;
        }

        this.cartItemsSignal.set(newItems);

        const token = this.tokenSignal();
        if (token) {
            try {
                await this.http.post(
                    `${this.apiUrl}/api/cart/add`,
                    { itemId },
                    { headers: { token } }
                ).toPromise();
            } catch (error) {
                console.error('Error adding to cart:', error);
            }
        }
    }

    async removeFromCart(itemId: string): Promise<void> {
        const currentItems = this.cartItemsSignal();
        const newItems = { ...currentItems };

        if (newItems[itemId] > 0) {
            newItems[itemId] = newItems[itemId] - 1;
        }

        this.cartItemsSignal.set(newItems);

        const token = this.tokenSignal();
        if (token) {
            try {
                await this.http.post(
                    `${this.apiUrl}/api/cart/remove`,
                    { itemId },
                    { headers: { token } }
                ).toPromise();
            } catch (error) {
                console.error('Error removing from cart:', error);
            }
        }
    }

    setToken(token: string | null): void {
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
        this.tokenSignal.set(token);
    }

    clearCart(): void {
        this.cartItemsSignal.set({});
    }

    getUrl(): string {
        return this.apiUrl;
    }
}
