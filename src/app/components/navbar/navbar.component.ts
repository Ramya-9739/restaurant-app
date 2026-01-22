import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important!
import { RouterModule } from '@angular/router'; // Important!
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  // These must match the names in the import lines above
  imports: [CommonModule, RouterModule], 
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  private cartService = inject(CartService);
  cartCount = 0;

  constructor() {
    this.cartService.getCart().subscribe(items => {
      this.cartCount = items.length;
    });
  }
}