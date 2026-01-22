import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService); 
  
  cartItems: any[] = [];
  totalPrice: number = 0; // 1. Added this variable to fix your error

  ngOnInit() {
    this.cartService.getCart().subscribe((items: any[]) => {
      this.cartItems = items;
      this.calculateTotal(); // 2. Call the calculator
    });
  }

  // 3. This function calculates the total cost
  calculateTotal() {
    this.totalPrice = this.cartItems.reduce((acc, item) => acc + item.price, 0);
  }
  removeItem(index: number) {
  this.cartService.removeOne(index); // This tells the service to delete the item
}
}
