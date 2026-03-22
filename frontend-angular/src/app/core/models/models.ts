export interface Food {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export interface CartItems {
    [key: string]: number;
}

export interface User {
    name: string;
    email: string;
    password?: string;
}

export interface AuthResponse {
    success: boolean;
    token?: string;
    message?: string;
}

export interface Order {
    _id: string;
    userId: string;
    items: OrderItem[];
    amount: number;
    address: Address;
    status: string;
    date: Date;
    payment: boolean;
}

export interface OrderItem {
    _id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Address {
    firstName: string;
    lastName: string;
    email: string;
    street: string;
    city: string;
    state: string;
    zipcode: string;
    country: string;
    phone: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}

export interface OrderPlaceResponse {
    success: boolean;
    session_url?: string;
    message?: string;
}
