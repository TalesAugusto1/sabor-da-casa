import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem } from '../types';

const CART_KEY = '@sabor_da_casa:cart';

export const cartService = {
  async getCart(): Promise<CartItem[]> {
    try {
      const cartJson = await AsyncStorage.getItem(CART_KEY);
      return cartJson ? JSON.parse(cartJson) : [];
    } catch (error) {
      console.error('Error loading cart:', error);
      return [];
    }
  },

  async addToCart(item: CartItem): Promise<void> {
    try {
      const cart = await this.getCart();
      cart.push(item);
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  },

  async updateCartItem(index: number, item: CartItem): Promise<void> {
    try {
      const cart = await this.getCart();
      cart[index] = item;
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error updating cart item:', error);
    }
  },

  async removeFromCart(index: number): Promise<void> {
    try {
      const cart = await this.getCart();
      cart.splice(index, 1);
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  },

  async clearCart(): Promise<void> {
    try {
      await AsyncStorage.setItem(CART_KEY, JSON.stringify([]));
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  },

  calculateItemTotal(item: CartItem): number {
    let total = item.dish.price;

    if (item.selectedOptions && item.dish.options) {
      item.dish.options.forEach((option) => {
        const selectedChoiceId = item.selectedOptions[option.id];
        const choice = option.choices.find((c) => c.id === selectedChoiceId);
        if (choice && choice.priceModifier) {
          total += choice.priceModifier;
        }
      });
    }

    if (item.selectedAddons && item.dish.addons) {
      item.selectedAddons.forEach((addonId) => {
        const addon = item.dish.addons!.find((a) => a.id === addonId);
        if (addon) {
          total += addon.price;
        }
      });
    }

    return total * item.quantity;
  },
};
