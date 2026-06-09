import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-veg',
  standalone: false,
  templateUrl: './veg.html',
  styleUrls: ['./veg.css']
})
export class Veg {
  foods = [
    { name: 'Paneer Butter Masala', price: 249, icon: '🍛' },
    { name: 'Veg Biryani', price: 199, icon: '🥘' },
    { name: 'Masala Dosa', price: 129, icon: '🥞' },
    { name: 'Chole Bhature', price: 149, icon: '🍲' },
    { name: 'Veg Thali', price: 299, icon: '🍱' },
    { name: 'Cheese Pizza', price: 229, icon: '🍕' }
  ];

  constructor(private cartService: CartService) { }

  addFood(food: { name: string; price: number; icon: string }) {
    this.cartService.addToCart(food);
    alert(food.name + ' added to cart');
  }
}