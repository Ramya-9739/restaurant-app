import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. Must import this for ngModel
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, FormsModule], // 2. Must add FormsModule here
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.css']
})
export class MenuListComponent implements OnInit {
  private menuService = inject(MenuService);

  menuItems: any[] = [];      // Your original list
  filteredMenu: any[] = [];   // The list that changes when you search
  searchText: string = '';    // The text from the search box

  ngOnInit(): void {
    // Load the items from the service
    this.menuItems = this.menuService.getMenuItems();
    // Start by showing all items
    this.filteredMenu = this.menuItems;
  }

  // 3. This is the function your HTML was missing!
  filterResults() {
    if (!this.searchText) {
      this.filteredMenu = this.menuItems;
    } else {
      this.filteredMenu = this.menuItems.filter(item =>
        item.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }

  addToCart(item: any) {
    // Assuming you have a cart logic here
    console.log('Added to cart:', item);
  }
}