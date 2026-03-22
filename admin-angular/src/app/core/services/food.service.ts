import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FoodItem, ApiResponse } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class FoodService {
    private readonly apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    addFood(formData: FormData): Observable<ApiResponse<any>> {
        return this.http.post<ApiResponse<any>>(`${this.apiUrl}/api/food/add`, formData);
    }

    getFoodList(): Observable<ApiResponse<FoodItem[]>> {
        return this.http.get<ApiResponse<FoodItem[]>>(`${this.apiUrl}/api/food/list`);
    }

    removeFood(id: string): Observable<ApiResponse<any>> {
        return this.http.post<ApiResponse<any>>(`${this.apiUrl}/api/food/remove`, { id });
    }

    getUrl(): string {
        return this.apiUrl;
    }
}
