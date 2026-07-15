<template>
  <div class="pt-24 pb-16 bg-[#F8FAFC] min-h-screen font-sans">

    <!-- ================= HERO SECTION ================= -->
    <section class="max-w-7xl mx-auto px-4 mb-12">
      <div class="relative h-[500px] rounded-[2rem] overflow-hidden shadow-2xl shadow-indigo-100">
        <img
          src="/src/asset/images/product/karyaanakbangsa.jpg"
          alt="Dukung Produk Lokal Indonesia"
          class="w-full h-full object-cover"
        />
        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>

        <div class="absolute inset-0 flex flex-col justify-center px-8 md:px-16 text-white">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 w-fit mb-6">
            <span class="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-100">
              Karya Anak Bangsa
            </p>
          </div>

          <h2 class="text-4xl md:text-6xl font-black mb-6 leading-tight max-w-2xl">
            Dukung Karya Lokal, <br/>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-200">
              Majukan UMKM
            </span> Indonesia
          </h2>

          <p class="text-lg text-slate-300 mb-10 max-w-md leading-relaxed">
            Temukan produk-produk unik dan berkualitas hasil dikurasi langsung dari pengrajin terbaik Nusantara.
          </p>

          <div class="flex gap-4 mb-4">
            <button class="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
              Belanja Sekarang
            </button>
            <button class="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md border border-white/30 transition-all">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= MAIN CONTENT ================= -->
    <section class="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-10">

      <!-- ========== SIDEBAR FILTER (PREMIUM LOOK) ========== -->
      <aside class="w-full lg:w-72 shrink-0">
        <div class="lg:sticky lg:top-28 space-y-6">
          <div class="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <!-- Header -->
            <div class="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h2 class="font-bold text-slate-800">Filter</h2>
              <button class="text-xs font-bold text-indigo-600 hover:underline uppercase">Reset</button>
            </div>

            <div class="p-6 space-y-8">
              <!-- Kategori -->
              <div>
                <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Kategori</h3>
                <div class="space-y-3">
                  <label v-for="cat in categories" :key="cat" class="group flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all" />
                    <span class="text-sm text-slate-600 group-hover:text-indigo-600 transition-colors">{{ cat }}</span>
                  </label>
                </div>
              </div>

              <!-- Harga -->
              <div>
                <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Rentang Harga</h3>
                <div class="space-y-3">
                  <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">Rp</span>
                    <input type="number" placeholder="Min" class="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" />
                  </div>
                  <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">Rp</span>
                    <input type="number" placeholder="Max" class="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <!-- Lokasi -->
              <div>
                <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Asal Daerah</h3>
                <div class="flex flex-wrap gap-2">
                  <button v-for="loc in locations" :key="loc" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all">
                    {{ loc }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- ========== PRODUCT GRID ========== -->
      <div class="flex-1">
        <!-- Grid Header -->
        <div class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <p class="text-slate-500 text-sm">
            Menampilkan <span class="font-bold text-slate-900">{{ products.length }}</span> produk kualitas terbaik
          </p>

          <div class="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase">Urutkan:</span>
            <select class="text-sm font-bold text-slate-700 bg-transparent outline-none cursor-pointer">
              <option>Paling Sesuai</option>
              <option>Terbaru</option>
              <option>Harga Terendah</option>
            </select>
          </div>
        </div>

        <!-- Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
  <router-link
    v-for="product in productStore.products"
    :key="product.id"
    :to="`/product/${product.id}`"
    class="group bg-white rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-100/50 hover:-translate-y-2 transition-all duration-300"
  >
    <!-- Gunakan product.image_url dan format harga seperti contoh Home.vue di atas -->
    <div class="relative aspect-[1/1] overflow-hidden bg-slate-100">
      <img :src="product.image_url" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
    </div>
    <div class="p-6">
       <span class="text-[10px] font-bold text-indigo-500 uppercase mb-1">{{ product.category }}</span>
       <h3 class="font-bold text-slate-800 text-lg leading-tight line-clamp-2 group-hover:text-indigo-600">{{ product.name }}</h3>
       <p class="text-xl font-black text-slate-900 mt-4">Rp{{ Number(product.price).toLocaleString("id-ID") }}</p>
    </div>
  </router-link>
</div>

        <!-- Pagination (Opsional) -->
        <div class="mt-16 flex justify-center">
          <button class="px-8 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all">
            Muat Lebih Banyak
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { onMounted } from "vue";
import { useProductStore } from "@/stores/productStore";

const productStore = useProductStore();

onMounted(() => {
  productStore.fetchProducts();
});

const categories = ["Kesenian", "Kuliner", "Kesehatan", "Kerajinan"];
const locations = ["Denpasar", "Gianyar", "Ubud", "Klungkung", "Kintamani"];

const products = ref([
  {
    id: 1,
    name: "Kain Tenun Ikat Endek Motif Rangrang",
    price: 450000,
    rating: 4.9,
    sold: "350+",
    store: "Tenun Agung Bali",
    location: "Klungkung",
    badge: "Terlaris",
    image: "https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Pie Susu Asli Bali Box 20pcs",
    price: 65000,
    rating: 5.0,
    sold: "10rb+",
    store: "Oleh-Oleh Khas",
    location: "Denpasar",
    badge: "Populer",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1000&auto=format&fit=crop"
  }
]);
</script>

<style scoped>
/* Custom smoothing for fonts */
div {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
