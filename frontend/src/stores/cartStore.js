// stores/cartStore.js
import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    cartItems: []
  }),

  getters: {
    // Menghitung total harga
    totalPrice: (state) =>
      state.cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    // Menghitung jumlah barang (PENTING untuk Navbar)
    totalItems: (state) =>
      state.cartItems.reduce((total, item) => total + item.quantity, 0)
  },
  
  actions: {
    addToCart(product) {
      const existing = this.cartItems.find(i => i.id === product.id);

      if (existing) {
        existing.quantity++;
      } else {
        this.cartItems.push({
          ...product,
          quantity: 1
        });
      }
    },

    removeFromCart(id) {
      this.cartItems = this.cartItems.filter(i => i.id !== id);
    },

    increaseQuantity(id) {
      const item = this.cartItems.find(i => i.id === id);
      if (item) item.quantity++;
    },

    decreaseQuantity(id) {
      const item = this.cartItems.find(i => i.id === id);
      if (item && item.quantity > 1) item.quantity--;
    }
  }
});
