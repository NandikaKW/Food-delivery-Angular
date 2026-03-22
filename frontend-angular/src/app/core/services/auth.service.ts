import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse } from '../models/models';
import { CartService } from './cart.service';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly apiUrl = environment.apiUrl;

    constructor(
        private http: HttpClient,
        private cartService: CartService
    ) { }

    login(email: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/api/user/login`, {
            email,
            password
        });
    }

    register(name: string, email: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/api/user/register`, {
            name,
            email,
            password
        });
    }

    logout(): void {
        localStorage.removeItem('token');
        this.cartService.setToken(null);
        this.cartService.clearCart();
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem('token');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }
}
