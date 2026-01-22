import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component'; // 1. Added this

@Component({
  selector: 'app-root',
  standalone: true, // Ensuring it's standalone
  imports: [RouterOutlet, NavbarComponent], // 2. Added NavbarComponent here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('restaurant-app');
}