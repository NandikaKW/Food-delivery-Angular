import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, ApiResponse } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private readonly apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    getAllOrders(): Observable<ApiResponse<Order[]>> {
        return this.http.get<ApiResponse<Order[]>>(`${this.apiUrl}/api/order/list`);
    }

    updateStatus(orderId: string, status: string): Observable<ApiResponse<any>> {
        return this.http.post<ApiResponse<any>>(`${this.apiUrl}/api/order/status`, {
            orderId,
            status
        });
    }
}
