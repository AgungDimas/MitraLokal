<template>
  <main class="max-w-7xl mx-auto px-4 pt-32 pb-20 min-h-screen bg-[#FDFDFD] font-sans">
    <!-- HEADER -->
    <header class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
          <ShoppingBagIcon class="w-3 h-3" /> Shopping Bag
        </div>
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">Keranjang Belanja</h1>
        <p class="text-slate-400 mt-2 font-medium">
          Ada <span class="text-indigo-600 font-bold">{{ cartItems.length }} produk</span> dari UMKM Bali pilihanmu.
        </p>
      </div>
      <router-link to="/product" class="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-4">
        Lanjut Belanja →
      </router-link>
    </header>

    <!-- EMPTY STATE -->
    <div v-if="cartItems.length === 0" class="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
      <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
        <ShoppingCartIcon class="w-10 h-10 text-slate-200" />
      </div>
      <p class="text-xl font-bold text-slate-800">Keranjang kamu masih kosong</p>
      <p class="text-slate-400 mt-2 mb-8">Yuk, temukan produk unik dari pengrajin lokal!</p>
      <router-link
        to="/product"
        class="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
      >
        Mulai Jelajah
      </router-link>
    </div>

    <!-- MAIN CONTENT -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

      <!-- LEFT: CART LIST -->
      <div class="lg:col-span-8 space-y-6">
        <div
          v-for="item in cartItems"
          :key="item.id"
          class="group bg-white rounded-[2.5rem] border border-slate-100 p-6 flex flex-col sm:flex-row gap-6 hover:shadow-2xl hover:shadow-slate-100 transition-all duration-500"
        >
          <!-- Product Image -->
          <div class="relative overflow-hidden rounded-3xl w-full sm:w-32 h-32 bg-slate-50 shrink-0">
            <img :src="item.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          </div>

          <!-- Detail -->
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start">
                <h3 class="font-black text-slate-800 text-xl leading-tight group-hover:text-indigo-600 transition-colors">
                  {{ item.name }}
                </h3>
                <button
                  @click="cartStore.removeFromCart(item.id)"
                  class="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2Icon class="w-5 h-5" />
                </button>
              </div>
              <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">UMKM Lokal Bali</p>
            </div>

            <div class="flex items-center justify-between mt-6">
              <!-- Quantity Control -->
              <div class="flex items-center bg-slate-50 rounded-2xl p-1 border border-slate-100">
                <button
                  @click="cartStore.decreaseQuantity(item.id)"
                  class="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm disabled:opacity-30"
                  :disabled="item.quantity <= 1"
                >
                  −
                </button>
                <span class="px-5 text-sm font-black text-slate-800">{{ item.quantity }}</span>
                <button
                  @click="cartStore.increaseQuantity(item.id)"
                  class="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                >
                  +
                </button>
              </div>

              <!-- Price -->
              <p class="text-xl font-black text-slate-900">
                Rp {{ (item.price * item.quantity).toLocaleString("id-ID") }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT: ORDER SUMMARY -->
      <div class="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
        <div class="bg-indigo-900 rounded-[3rem] p-8 text-white shadow-2xl shadow-indigo-200 overflow-hidden relative">
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>

          <h2 class="text-xl font-black mb-8 flex items-center gap-2">
            Ringkasan Pesanan
          </h2>

          <div class="space-y-4 text-sm font-medium opacity-90">
            <div class="flex justify-between">
              <span class="text-indigo-200">Total Harga ({{ cartItems.length }} item)</span>
              <span class="font-bold font-mono text-lg text-white">Rp {{ totalPrice.toLocaleString("id-ID") }}</span>
            </div>

            <div class="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
              <div class="flex items-center gap-2">
                <TicketIcon class="w-4 h-4 text-indigo-300" />
                <span class="text-xs">Gunakan Voucher</span>
              </div>
              <ChevronRightIcon class="w-4 h-4 opacity-50" />
            </div>

            <div class="flex justify-between border-b border-indigo-800 pb-4">
              <span class="text-indigo-200">Biaya Layanan</span>
              <span class="font-bold text-white">Rp 1.000</span>
            </div>
          </div>

          <div class="mt-8 mb-8">
            <p class="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Total Bayar</p>
            <p class="text-4xl font-black text-white leading-none">
              Rp {{ (totalPrice + 1000).toLocaleString("id-ID") }}
            </p>
          </div>

          <router-link
            to="/checkout"
            class="block w-full bg-white text-indigo-900 text-center py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl hover:bg-indigo-50 transition-all active:scale-[0.98]"
          >
            Checkout Sekarang
          </router-link>

          <div class="mt-6 flex items-center justify-center gap-2 opacity-60">
            <ShieldCheckIcon class="w-4 h-4 text-indigo-300" />
            <p class="text-[10px] font-bold uppercase tracking-tighter">Secure & Encrypted</p>
          </div>
        </div>

        <div class="bg-amber-50 rounded-3xl p-5 border border-amber-100 flex items-start gap-4">
           <p class="text-xl text-amber-500">✨</p>
           <p class="text-xs text-amber-700 leading-relaxed font-medium">
             Belanja produk UMKM berarti mendukung pendidikan anak pengrajin di Bali.
           </p>
        </div>
      </div>
    </div>

    <!-- RECOMMENDATION SECTION -->
    <section class="mt-32 border-t border-slate-100 pt-20">
      <div class="flex items-center justify-between mb-10">
        <h2 class="text-3xl font-black text-slate-900 tracking-tight">Mungkin Kamu Suka</h2>
        <router-link to="/product" class="text-xs font-black uppercase tracking-widest text-indigo-600">Lihat Semua</router-link>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div
          v-for="rec in recommendations"
          :key="rec.id"
          class="group cursor-pointer"
        >
          <div class="relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 mb-4 transition-transform duration-500 hover:shadow-2xl hover:shadow-indigo-100">
            <img :src="rec.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="text-[10px] font-black text-indigo-600 uppercase">View</span>
            </div>
          </div>
          <h3 class="text-sm font-black text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">{{ rec.name }}</h3>
          <p class="text-sm font-bold text-slate-400 mt-1">Rp {{ rec.price.toLocaleString("id-ID") }}</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useCartStore } from "@/stores/cartStore";
import { storeToRefs } from "pinia";
import {
  Trash2Icon,
  ShoppingCartIcon,
  ShoppingBagIcon,
  ShieldCheckIcon,
  TicketIcon,
  ChevronRightIcon
} from "lucide-vue-next";

const cartStore = useCartStore();
const { cartItems, totalPrice } = storeToRefs(cartStore);

// Data dummy untuk rekomendasi
const recommendations = [
  { id: 101, name: "Tas Anyam Rotan Bali", price: 250000, image: "/src/asset/images/product/tas-anyaman.jpg" },
  { id: 102, name: "Dompet Kulit Ukir", price: 150000, image: "/src/asset/images/product/batik.jpg" },
  { id: 103, name: "Sandal Kulit Pria", price: 300000, image: "/src/asset/images/product/sandal-ukir.jpg" },
  { id: 104, name: "Topi Caping Lukis", price: 50000, image: "/src/asset/images/product/aromaterapi.jpg" },
];
</script>

<style scoped>
/* Smooth typography */
main {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
