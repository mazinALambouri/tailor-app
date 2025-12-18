import AsyncStorage from '@react-native-async-storage/async-storage';
import { Profile, CartItem, Booking } from '../types';

const PROFILES_KEY = '@tailor_app_profiles';
const FAVORITES_KEY = '@tailor_app_favorites';
const CART_KEY = '@tailor_app_cart';
const BOOKINGS_KEY = '@tailor_app_bookings';

export const storage = {
  async getProfiles(): Promise<Profile[]> {
    try {
      const data = await AsyncStorage.getItem(PROFILES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting profiles:', error);
      return [];
    }
  },

  async saveProfile(profile: Profile): Promise<void> {
    try {
      const profiles = await this.getProfiles();
      const index = profiles.findIndex(p => p.id === profile.id);
      if (index >= 0) {
        profiles[index] = profile;
      } else {
        profiles.push(profile);
      }
      await AsyncStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  },

  async deleteProfile(id: string): Promise<void> {
    try {
      const profiles = await this.getProfiles();
      const filtered = profiles.filter(p => p.id !== id);
      await AsyncStorage.setItem(PROFILES_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting profile:', error);
    }
  },

  async getFavorites(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  async toggleFavorite(fabricId: string): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const index = favorites.indexOf(fabricId);
      if (index >= 0) {
        favorites.splice(index, 1);
      } else {
        favorites.push(fabricId);
      }
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  },

  async getCart(): Promise<CartItem[]> {
    try {
      const data = await AsyncStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  async addToCart(item: CartItem): Promise<void> {
    try {
      const cart = await this.getCart();
      const index = cart.findIndex(
        i => i.fabricId === item.fabricId && i.selectedColor === item.selectedColor
      );
      if (index >= 0) {
        cart[index].quantity += item.quantity;
      } else {
        cart.push(item);
      }
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  },

  async removeFromCart(fabricId: string, color: string): Promise<void> {
    try {
      const cart = await this.getCart();
      const filtered = cart.filter(
        i => !(i.fabricId === fabricId && i.selectedColor === color)
      );
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(filtered));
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

  async getBookings(): Promise<Booking[]> {
    try {
      const data = await AsyncStorage.getItem(BOOKINGS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting bookings:', error);
      return [];
    }
  },

  async saveBooking(booking: Booking): Promise<void> {
    try {
      const bookings = await this.getBookings();
      const index = bookings.findIndex(b => b.id === booking.id);
      if (index >= 0) {
        bookings[index] = booking;
      } else {
        bookings.push(booking);
      }
      await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch (error) {
      console.error('Error saving booking:', error);
    }
  },
};
