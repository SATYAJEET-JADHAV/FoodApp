import { Injectable } from '@angular/core';

export interface CartItem {
  name: string;
  price: number;
  icon: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];

  addToCart(item: { name: string; price: number; icon: string }) {
    const existingItem = this.cartItems.find(cartItem => cartItem.name === item.name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({
        name: item.name,
        price: item.price,
        icon: item.icon,
        quantity: 1
      });
    }
  }

  getCartItems() {
    return this.cartItems;
  }

  getCartCount() {
    return this.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  getTotalAmount() {
    return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  increaseQuantity(itemName: string) {
    const item = this.cartItems.find(cartItem => cartItem.name === itemName);

    if (item) {
      item.quantity++;
    }
  }

  decreaseQuantity(itemName: string) {
    const item = this.cartItems.find(cartItem => cartItem.name === itemName);

    if (item) {
      item.quantity--;

      if (item.quantity <= 0) {
        this.removeItem(itemName);
      }
    }
  }

  removeItem(itemName: string) {
    this.cartItems = this.cartItems.filter(item => item.name !== itemName);
  }

  clearCart() {
    this.cartItems = [];
  }
}