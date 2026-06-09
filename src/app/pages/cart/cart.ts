import { Component } from '@angular/core';
import { CartItem, CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart {
  cartItems: CartItem[] = [];

  constructor(public cartService: CartService) {
    this.cartItems = this.cartService.getCartItems();
  }

  increase(itemName: string) {
    this.cartService.increaseQuantity(itemName);
    this.cartItems = this.cartService.getCartItems();
  }

  decrease(itemName: string) {
    this.cartService.decreaseQuantity(itemName);
    this.cartItems = this.cartService.getCartItems();
  }

  remove(itemName: string) {
    this.cartService.removeItem(itemName);
    this.cartItems = this.cartService.getCartItems();
  }

  clearCart() {
    this.cartService.clearCart();
    this.cartItems = this.cartService.getCartItems();
  }

  placeOrder() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    alert('Order placed successfully!');
    this.clearCart();
  }
}