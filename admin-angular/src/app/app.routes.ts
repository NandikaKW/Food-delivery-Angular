import { Routes } from '@angular/router';
import { AddComponent } from './pages/add/add.component';
import { ListComponent } from './pages/list/list.component';
import { OrdersComponent } from './pages/orders/orders.component';

export const routes: Routes = [
    { path: '', redirectTo: '/add', pathMatch: 'full' },
    { path: 'add', component: AddComponent },
    { path: 'list', component: ListComponent },
    { path: 'orders', component: OrdersComponent }
];
