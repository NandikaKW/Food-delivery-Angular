import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
    selector: 'app-login-popup',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login-popup.component.html',
    styleUrls: ['./login-popup.component.css']
})
export class LoginPopupComponent {
    @Output() closePopup = new EventEmitter<void>();

    currState: 'Login' | 'Sign Up' = 'Login';
    data = {
        name: '',
        email: '',
        password: ''
    };

    constructor(
        private authService: AuthService,
        private cartService: CartService,
        private toastService: ToastService
    ) { }

    onClose(): void {
        this.closePopup.emit();
    }

    setCurrState(state: 'Login' | 'Sign Up'): void {
        this.currState = state;
    }

    onSubmit(): void {
        if (this.currState === 'Login') {
            this.authService.login(this.data.email, this.data.password).subscribe({
                next: (response) => {
                    if (response.success && response.token) {
                        this.cartService.setToken(response.token);
                        this.toastService.success('Login Successful');
                        this.onClose();
                    } else {
                        this.toastService.error(response.message || 'Login Failed');
                    }
                },
                error: (err) => {
                    this.toastService.error('Error: ' + err.message);
                }
            });
        } else {
            this.authService.register(this.data.name, this.data.email, this.data.password).subscribe({
                next: (response) => {
                    if (response.success && response.token) {
                        this.cartService.setToken(response.token);
                        this.toastService.success('Registration Successful');
                        this.onClose();
                    } else {
                        this.toastService.error(response.message || 'Registration Failed');
                    }
                },
                error: (err) => {
                    this.toastService.error('Error: ' + err.message);
                }
            });
        }
    }
}
