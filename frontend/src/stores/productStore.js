import { defineStore } from 'pinia';
import axios from 'axios';

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    currentProduct: null,
    loading: false
  }),
  actions: {
    async fetchProducts() {
      this.loading = true;
      try {
        const res = await axios.get('http://localhost:3000/api/products');
        this.products = res.data;
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        this.loading = false;
      }
    },

    async fetchProductById(id) {
      try {
        const res = await axios.get(`http://localhost:3000/api/products/${id}`);
        this.currentProduct = res.data;
      } catch (error) {
        console.error("Gagal mengambil detail:", error);
      }
    },

    async addProduct(formData) {
      try {
        await axios.post('http://localhost:3000/api/products', formData);
        await this.fetchProducts();
      } catch (error) {
        console.error("Gagal menambah produk:", error);
        throw error;
      }
    },

    async updateProduct(id, formData) {
      try {
        await axios.put(`http://localhost:3000/api/products/${id}`, formData);
        await this.fetchProducts();
      } catch (error) {
        console.error("Gagal update produk:", error);
        throw error;
      }
    },

    async deleteProduct(id) {
      if (confirm('Yakin ingin menghapus produk ini?')) {
        try {
          await axios.delete(`http://localhost:3000/api/products/${id}`);
          await this.fetchProducts();
        } catch (error) {
          console.error("Gagal menghapus:", error);
        }
      }
    }
  }
});
