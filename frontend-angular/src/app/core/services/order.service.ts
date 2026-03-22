import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, Address, OrderPlaceResponse, ApiResponse } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private readonly apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    placeOrder(address: Address, items: any[], amount: number): Observable<OrderPlaceResponse> {
        const token = localStorage.getItem('token');
        return this.http.post<OrderPlaceResponse>(
            `${this.apiUrl}/api/order/place`,
            { address, items, amount },
            { headers: { token: token || '' } }
        );
    }

    verifyPayment(success: string, orderId: string): Observable<ApiResponse<any>> {
        return this.http.post<ApiResponse<any>>(`${this.apiUrl}/api/order/verify`, {
            success,
            orderId
        });
    }

    getUserOrders(): Observable<ApiResponse<Order[]>> {
        const token = localStorage.getItem('token');
        return this.http.post<ApiResponse<Order[]>>(
            `${this.apiUrl}/api/order/userorders`,
            {},
            { headers: { token: token || '' } }
        );
    }
}
