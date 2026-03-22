import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { LoginPopupComponent } from './shared/components/login-popup/login-popup.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { SpinnerComponent } from './shared/components/spinner/spinner.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        NavbarComponent,
        FooterComponent,
        LoginPopupComponent,
        ToastComponent,
        SpinnerComponent
    ],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    title = 'frontend-angular';
    showLogin = false;

    toggleLoginPopup(): void {
        this.showLogin = !this.showLogin;
    }
}

// Browser
//    ↓
// index.html
//    ↓
// <app-root>
//    ↓
// app.component.ts
//    ↓
// app.component.html

// the AppComponent imports several shared components such as NavbarComponent, LoginPopupComponent, ToastComponent, SpinnerComponent, and FooterComponent, along with RouterOutlet.


// HomeComponent creates category ("All")
//         │
//         ▼
// Pass category → ExploreMenuComponent
//         │
//         ▼
// User clicks a menu item
//         │
//         ▼
// ExploreMenu emits categoryChange event
//         │
//         ▼
// HomeComponent receives event
//         │
//         ▼
// onCategoryChange() updates category
//         │
//         ▼
// Updated category sent to FoodDisplayComponent
//         │
//         ▼
// FoodDisplay filters foods





