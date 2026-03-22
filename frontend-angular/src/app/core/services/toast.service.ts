import { Injectable, signal } from '@angular/core';

export interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    toasts = signal<Toast[]>([]);
    private counter = 0;

    success(message: string): void {
        this.addToast(message, 'success');
    }

    error(message: string): void {
        this.addToast(message, 'error');
    }

    info(message: string): void {
        this.addToast(message, 'info');
    }

    private addToast(message: string, type: 'success' | 'error' | 'info'): void {
        const id = this.counter++;
        this.toasts.update(current => [...current, { id, message, type }]);

        setTimeout(() => {
            this.remove(id);
        }, 3000);
    }

    remove(id: number): void {
        this.toasts.update(current => current.filter(t => t.id !== id));
    }
}
