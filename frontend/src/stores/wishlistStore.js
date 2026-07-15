import { defineStore } from "pinia";

export const useWishlistStore = defineStore("wishlist", {
  state: () => ({
    wishlistItems: [] // Nama disamakan dengan yang dipanggil di Profile.vue
  }),

  actions: {
    toggleWishlist(product) {
      const index = this.wishlistItems.findIndex(
        item => item.id === product.id
      );

      if (index !== -1) {
        this.wishlistItems.splice(index, 1);
      } else {
        this.wishlistItems.push(product);
      }
    },

    isInWishlist(id) {
      return this.wishlistItems.some(item => item.id === id);
    },

    removeWishlist(id) {
      this.wishlistItems = this.wishlistItems.filter(item => item.id !== id);
    }
  }
});
