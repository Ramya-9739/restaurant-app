import { Routes } from '@angular/router';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { CartComponent } from './components/cart/cart.component'; // Add this

export const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'menu', component: MenuListComponent },
  { path: 'cart', component: CartComponent } // Add this
];