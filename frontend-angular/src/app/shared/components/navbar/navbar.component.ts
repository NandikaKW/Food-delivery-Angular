import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
    @Output() showLoginPopup = new EventEmitter<void>();

    activeMenu: string = 'home';

    constructor(
        public cartService: CartService,
        public authService: AuthService,
        private router: Router
    ) { }

    setMenu(menu: string): void {
        this.activeMenu = menu;
    }

    scrollToSection(sectionId: string, menuName: string): void {
        this.activeMenu = menuName;
        if (this.router.url === '/' || this.router.url.startsWith('/#')) {
            this.scrollToElement(sectionId);
        } else {
            this.router.navigate(['/']).then(() => {
                setTimeout(() => {
                    this.scrollToElement(sectionId);
                }, 100);
            });
        }
    }

    private scrollToElement(elementId: string): void {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    onSignIn(): void {
        this.showLoginPopup.emit();
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/']);
    }

    navigateToOrders(): void {
        this.router.navigate(['/myorders']);
    }
}
