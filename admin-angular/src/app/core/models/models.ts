export interface FoodItem {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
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
