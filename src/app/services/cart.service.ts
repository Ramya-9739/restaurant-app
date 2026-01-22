import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>([]);

  getCart() {
    return this.cartSubject.asObservable();
  }

  addToCart(item: any) {
    this.cartItems.push(item);
    this.cartSubject.next(this.cartItems);

  }
  removeOne(index: number) {
  this.cartItems.splice(index, 1); // Removes 1 item at that position
  this.cartSubject.next(this.cartItems); // Updates everyone watching the cart
}
}