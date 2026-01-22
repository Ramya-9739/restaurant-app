import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private menuItems = [
  { id: 1, name: 'Margherita Pizza', price: 12.99, description: 'Fresh mozzarella, tomato sauce, and basil.' },
  { id: 2, name: 'Veggie Burger', price: 10.50, description: 'Plant-based patty with avocado and sprouts.' },
  { id: 3, name: 'Pasta Carbonara', price: 14.00, description: 'Creamy sauce with pancetta and parmesan.' },
  { id: 4, name: 'Chicken Caesar Salad', price: 11.25, description: 'Crisp romaine and grilled chicken.' },
  { id: 5, name: 'Mushroom Risotto', price: 15.50, description: 'Creamy arborio rice with wild mushrooms.' },
  { id: 6, name: 'Chocolate Lava Cake', price: 8.99, description: 'Warm cake with a gooey chocolate center.' },
  { id: 7, name: 'Garlic Bread 🥖', price: 5.99, description: 'Toasted baguette with herb-infused garlic butter.' },
  { id: 8, name: 'Grilled Salmon 🐟', price: 22.00, description: 'Wild-caught salmon with lemon butter sauce.' },
  { id: 9, name: 'Buffalo Wings 🍗', price: 11.00, description: 'Crispy wings tossed in spicy buffalo glaze.' },
  { id: 10, name: 'Classic Cheeseburger 🍔', price: 10.99, description: 'Angus beef with cheddar, pickles, and onion.' },
  { id: 11, name: 'Truffle Pasta 🍝', price: 16.00, description: 'Linguine tossed in premium black truffle oil.' },
  { id: 12, name: 'Classic Tiramisu ☕', price: 8.00, description: 'Espresso-soaked ladyfingers with mascarpone.' }
];


  getMenuItems() {
    return this.menuItems;
  }
}