<template>
  <main class="bg-[#FDFDFD] min-h-screen">

    <!-- ======================= HERO SECTION ======================= -->
    <section class="max-w-7xl mx-auto px-4 pt-8 mb-20">
      <div class="relative h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100">
        <!-- Background Image with Parallax-like feel -->
        <img
          src="/src/asset/images/our/bakso.jpg"
          class="absolute inset-0 w-full h-full object-cover scale-105"
          alt="Hero Background"
        />
        <!-- Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

        <div class="relative z-10 h-full flex flex-col items-start justify-center text-left text-white px-8 md:px-20 max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-100">Handcrafted With Soul</p>
          </div>

          <h1 class="text-5xl md:text-7xl font-black mb-6 leading-[1.1]">
            Authentic Bali, <br />
            <span class="text-amber-400">Delivered.</span>
          </h1>

          <p class="text-lg text-gray-200 mb-10 leading-relaxed opacity-90">
            Mendukung pengrajin lokal dan melestarikan warisan budaya Bali melalui perdagangan berkelanjutan yang langsung ke pintu Anda.
          </p>

          <div class="flex flex-wrap gap-4">
            <router-link
              to="/product"
              class="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/30 active:scale-95"
            >
              Jelajahi Koleksi
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================= FEATURED CATEGORIES ======================= -->
    <section class="max-w-7xl mx-auto px-4 mb-24">
      <div class="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
        <div>
          <h2 class="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 mb-2">Discovery</h2>
          <h3 class="text-4xl font-black text-slate-900">Kategori Unggulan</h3>
        </div>
        <router-link to="/product" class="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-all">
          Lihat Semua <span class="group-hover:translate-x-1 transition-transform">→</span>
        </router-link>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <router-link
          v-for="cat in featuredCategories"
          :key="cat.name"
          :to="`/product?kategori=${cat.name}`"
          class="relative group h-64 rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
        >
          <img :src="cat.image" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div class="absolute bottom-6 left-6">
            <p class="text-white font-bold text-xl">{{ cat.name }}</p>
            <p class="text-white/60 text-xs tracking-widest uppercase mt-1">Explore Item</p>
          </div>
        </router-link>
      </div>
    </section>

    <!-- ======================= BEST SELLERS (GRID REDESIGN) ======================= -->
     <section class="max-w-7xl mx-auto px-4 mb-32">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-black text-slate-900 mb-4">Produk Terlaris</h2>
        <div class="w-20 h-1.5 bg-amber-400 mx-auto rounded-full"></div>
      </div>

      <!-- Grid Produk Dinamis -->
       <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        <router-link v-for="product in productStore.products.slice(0, 5)" :key="product.id" :to="`/product/${product.id}`" class="group">
          <div class="relative aspect-[4/5] bg-slate-100 rounded-[2rem] overflow-hidden mb-4 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
            <img :src="product.image_url" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full"><span class="text-[10px] font-black text-indigo-600 uppercase">{{ product.category }}</span></div>
          </div>
          <div class="px-2">
            <h4 class="font-bold text-slate-800 mb-1 group-hover:text-indigo-600 truncate">{{ product.name }}</h4>
            <p class="font-black text-slate-900">Rp{{ Number(product.price).toLocaleString("id-ID") }}</p>
          </div>
        </router-link>
      </div>
    </section>

    <!-- ======================= MISSION SECTION (EDITORIAL STYLE) ======================= -->
    <section class="max-w-7xl mx-auto px-4 mb-32">
      <div class="bg-indigo-900 rounded-[3rem] overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-2 items-center">
          <div class="relative h-[400px] lg:h-full overflow-hidden">
            <img src="/src/asset/images/our/ourstory.jpg" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-indigo-900/20"></div>
          </div>

          <div class="p-12 lg:p-20 text-white">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-300 mb-6">Our Mission</h2>
            <h3 class="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Melestarikan Budaya, Memberdayakan UMKM.
            </h3>
            <p class="text-indigo-100/80 text-lg leading-relaxed mb-8">
              Tanpa perantara kaku, kami memastikan setiap rupiah yang Anda belanjakan berdampak langsung pada kesejahteraan pengrajin di pelosok Bali.
            </p>
            <router-link to="/about" class="inline-flex items-center gap-4 text-white font-bold group">
              <span class="border-b-2 border-amber-400 pb-1">Baca Cerita Kami</span>
              <span class="group-hover:translate-x-2 transition-transform text-amber-400 text-2xl">→</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================= WHY SHOP ======================= -->
    <section class="max-w-7xl mx-auto px-4 mb-32">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
        <div v-for="(benefit, index) in benefits" :key="index" class="group">
          <div class="w-20 h-20 bg-indigo-50 text-3xl flex items-center justify-center rounded-[2rem] mx-auto mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 group-hover:rotate-12">
            {{ benefit.icon }}
          </div>
          <h4 class="font-bold text-slate-900 mb-2">{{ benefit.title }}</h4>
          <p class="text-sm text-slate-500 leading-relaxed">{{ benefit.desc }}</p>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
import { ref } from "vue";
import { onMounted } from "vue";
import { useProductStore } from "@/stores/productStore";

const productStore = useProductStore();

onMounted(() => {
  productStore.fetchProducts();
});

const featuredCategories = ref([
  { name: "Kesenian", image: "/src/asset/images/our/kainendek.jpeg" },
  { name: "Kuliner", image: "/src/asset/images/our/kulinerayam.jpeg" },
  { name: "Kesehatan", image: "/src/asset/images/our/kesehatan.jpeg" },
  { name: "Kerajinan", image: "/src/asset/images/our/walldekor.jpeg" },
]);

const benefits = [
  { icon: "🌿", title: "UMKM Terverifikasi", desc: "Produk dikurasi ketat langsung dari pengrajin lokal Bali." },
  { icon: "💰", title: "Harga Adil", desc: "Sistem harga transparan yang mendukung keberlanjutan UMKM." },
  { icon: "🚚", title: "Pengiriman Aman", desc: "Proteksi ekstra untuk setiap barang pecah belah dan seni." },
  { icon: "❤️", title: "Dukung Lokal", desc: "Setiap transaksi Anda membantu menyekolahkan anak pengrajin." }
];
</script>



<style scoped>
/* Smooth Font Smoothing */
main {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom Hide Scrollbar but Keep Functionality */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
