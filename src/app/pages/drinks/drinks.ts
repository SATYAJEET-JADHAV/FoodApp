import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-drinks',
  standalone: false,
  templateUrl: './drinks.html',
  styleUrls: ['./drinks.css']
})
export class Drinks {
  drinks = [
    { name: 'Cold Coffee', price: 149, icon: '☕' },
    { name: 'Mango Juice', price: 99, icon: '🥭' },
    { name: 'Lemon Soda', price: 79, icon: '🍋' },
    { name: 'Chocolate Shake', price: 169, icon: '🍫' },
    { name: 'Mocktail', price: 199, icon: '🍹' },
    { name: 'Soft Drink', price: 69, icon: '🥤' }
  ];

  constructor(private cartService: CartService) { }

  addDrink(drink: { name: string; price: number; icon: string }) {
    this.cartService.addToCart(drink);
    alert(drink.name + ' added to cart');
  }
}