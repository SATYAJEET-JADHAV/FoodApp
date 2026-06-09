import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-nonveg',
  standalone: false,
  templateUrl: './nonveg.html',
  styleUrls: ['./nonveg.css']
})
export class Nonveg {
  foods = [
    { name: 'Chicken Biryani', price: 269, icon: '🍗' },
    { name: 'Butter Chicken', price: 329, icon: '🍛' },
    { name: 'Chicken Burger', price: 189, icon: '🍔' },
    { name: 'Fish Fry', price: 299, icon: '🐟' },
    { name: 'Mutton Curry', price: 399, icon: '🥘' },
    { name: 'Chicken Pizza', price: 279, icon: '🍕' }
  ];

  constructor(private cartService: CartService) { }

  addFood(food: { name: string; price: number; icon: string }) {
    this.cartService.addToCart(food);
    alert(food.name + ' added to cart');
  }
}