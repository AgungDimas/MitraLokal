<template>
  <main v-if="product" class="max-w-7xl mx-auto px-4 py-24">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-32">
      <!-- GALLERY -->
      <div class="lg:col-span-7 space-y-6">
        <div class="aspect-square bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-xl">
          <img :src="product.image_url" class="w-full h-full object-cover" />
        </div>
        <div class="flex gap-4">
          <div class="w-24 h-24 rounded-2xl overflow-hidden ring-2 ring-indigo-600 ring-offset-4">
            <img :src="product.image_url" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <!-- INFO -->
      <div class="lg:col-span-5 space-y-8">
        <div>
          <div class="flex items-center gap-2 text-amber-500 mb-2">★★★★★ <span class="text-slate-400 text-xs font-bold border-l pl-2">4.9 Rating</span></div>
          <h1 class="text-4xl font-black text-slate-900 mb-4">{{ product.name }}</h1>
          <div class="flex justify-between items-center border-b pb-6">
            <p class="text-4xl font-black text-indigo-600">Rp{{ Number(product.price).toLocaleString('id-ID') }}</p>
            <p class="text-xs font-bold text-slate-500 text-right">📍 Bali, Indonesia</p>
          </div>
        </div>

        <div class="space-y-3">
          <h3 class="text-xs font-black uppercase tracking-widest text-slate-400">Deskripsi Produk</h3>
          <p class="text-slate-600 leading-relaxed">{{ product.description || 'Produk buatan pengrajin lokal Bali dengan kualitas premium.' }}</p>
        </div>

        <!-- SELLER BOX -->
        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div class="flex items-center gap-4">
            <img src="https://i.pravatar.cc/100" class="w-14 h-14 rounded-2xl object-cover" />
            <div>
              <p class="font-black text-slate-800">Irwan Dwi Oktovi Asri</p>
              <p class="text-[10px] font-bold text-slate-400 uppercase">Denpasar, Bali</p>
            </div>
          </div>
          <div class="text-slate-300">→</div>
        </div>

        <!-- ACTIONS -->
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <button
              @click="showShareModal = true"
              class="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-slate-200 font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
            >
              📤 Bagikan
            </button>
            <!-- BUTTON WISHLIST -->
            <button
              @click="handleWishlist"
              :class="[
                'flex items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all active:scale-95 font-bold w-full',
                wishlistStore.isInWishlist(product.id)
                  ? 'bg-red-50 border-red-100 text-red-500'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              ]"
            >
              <span v-if="wishlistStore.isInWishlist(product.id)">❤️</span>
              <span v-else>🤍</span>
              {{ wishlistStore.isInWishlist(product.id) ? 'Favorit Saya' : 'Wishlist' }}
            </button>
          </div>
          <a :href="whatsappSellerLink" target="_blank" class="flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all">Hubungi Penjual 💬</a>

          <div class="pt-4 border-t border-dashed border-slate-200">
            <a :href="product.shopeeUrl" target="_blank"
              class="flex items-center justify-center gap-3 w-full bg-[#EE4D2D] text-white px-6 py-4 rounded-2xl font-bold hover:brightness-110 transition-all shadow-lg shadow-[#EE4D2D]/20">

              <!-- Logo Shopee -->
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg" class="h-6 brightness-0 invert" />

              <!-- Teks -->
              <span class="text-lg uppercase tracking-wider">Cek di Shopee</span>

            </a>
          </div>
          <button @click="handleAddToCart" class="w-full bg-indigo-600 text-white py-6 rounded-2xl font-black text-lg shadow-2xl shadow-indigo-100">Tambah ke Keranjang 🛒</button>
        </div>
      </div>
    </div>

    <!-- RELATED PRODUCTS -->
    <section class="border-t pt-20">
      <h3 class="text-3xl font-black text-slate-900 mb-12">Mungkin Kamu Suka</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <router-link v-for="rel in productStore.products.slice(0, 4)" :key="rel.id" :to="`/product/${rel.id}`" class="group">
          <div class="aspect-[4/5] bg-slate-100 rounded-[2rem] overflow-hidden mb-4 group-hover:-translate-y-2 transition-all">
            <img :src="rel.image_url" class="w-full h-full object-cover" />
          </div>
          <h4 class="font-bold text-slate-800 truncate">{{ rel.name }}</h4>
          <p class="font-black text-indigo-600 text-sm">Rp{{ Number(rel.price).toLocaleString('id-ID') }}</p>
        </router-link>
      </div>
    </section>
  </main>
  <Transition name="fade">
  <div v-if="showShareModal" class="fixed inset-0 z-[100] flex items-center justify-center px-4">
    <!-- Backdrop (Latar belakang gelap) -->
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" @click="showShareModal = false"></div>

    <!-- Konten Modal -->
    <div class="bg-white w-full max-w-sm rounded-[2.5rem] p-8 relative z-10 shadow-2xl animate-pop">
      <button @click="showShareModal = false" class="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors">
        ✕
      </button>

      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
          🔗
        </div>
        <h3 class="text-xl font-black text-slate-800">Bagikan Produk</h3>
        <p class="text-sm text-slate-500 mt-2">Dukung UMKM dengan membagikan karya ini!</p>
      </div>

      <!-- Grid Social Media -->
      <div class="grid grid-cols-4 gap-4 mb-8">
        <!-- WhatsApp -->
        <a :href="`https://wa.me/?text=Cek produk bagus ini: ${shareUrl}`" target="_blank" class="share-icon bg-[#25D366]">
          <svg class="w-6 h-6 fill-white" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.988 0 1.757.459 3.474 1.332 4.988l-1.416 5.176 5.286-1.387c1.446.788 3.075 1.203 4.735 1.203h.005c5.507 0 9.987-4.479 9.987-9.988 0-2.661-1.036-5.163-2.918-7.045s-4.384-2.919-7.044-2.919zm3.966 14.223c-.217.611-1.282 1.139-1.817 1.21-.493.066-1.139.081-1.817-.133-.434-.136-.938-.328-1.579-.604-2.73-1.174-4.524-3.921-4.661-4.103-.136-.182-1.111-1.474-1.111-2.812 0-1.338.701-1.996.951-2.268.217-.236.476-.296.634-.296h.454c.146 0 .341.01.492.368.188.448.649 1.583.708 1.702.059.12.098.259.019.416-.078.158-.117.259-.234.394-.117.135-.245.3-.351.403-.117.114-.24.238-.103.474.137.236.609 1.006 1.309 1.631.9.802 1.658 1.049 1.894 1.169.236.119.374.099.513-.059.138-.159.593-.694.752-.932.158-.237.317-.2.534-.119.217.082 1.378.65 1.616.768.237.118.396.178.455.277.058.1.058.577-.159 1.188z"/>
          </svg>
          <span class="text-[9px] font-bold text-white absolute -bottom-5 text-slate-400">WhatsApp</span>
        </a>

        <!-- Facebook -->
        <a :href="`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`" target="_blank" class="share-icon bg-[#1877F2]">
          <svg class="w-6 h-6 fill-white" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          <span class="text-[9px] font-bold text-white absolute -bottom-5 text-slate-400">Facebook</span>
        </a>

        <!-- X (Twitter) -->
        <a :href="`https://twitter.com/intent/tweet?url=${shareUrl}`" target="_blank" class="share-icon bg-[#000000]">
          <svg class="w-5 h-5 fill-white" viewBox="0 0 24 24">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z"/>
          </svg>
          <span class="text-[9px] font-bold text-white absolute -bottom-5 text-slate-400">X (Twitter)</span>
        </a>

        <!-- Telegram -->
        <a :href="`https://t.me/share/url?url=${shareUrl}`" target="_blank" class="share-icon bg-[#229ED9]">
          <svg class="w-6 h-6 fill-white" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
          </svg>
          <span class="text-[9px] font-bold text-white absolute -bottom-5 text-slate-400">Telegram</span>
        </a>
      </div>

      <!-- Salin Link Box -->
      <div class="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
        <input type="text" :value="shareUrl" readonly class="bg-transparent text-[10px] flex-1 px-2 outline-none text-slate-500 truncate" />
        <button @click="copyToClipboard" class="bg-indigo-600 text-white text-[10px] font-bold px-4 py-2 rounded-xl active:scale-90 transition-all">
          {{ copied ? 'Tersalin!' : 'Salin' }}
        </button>
      </div>
    </div>
  </div>
</Transition>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { useProductStore } from "@/stores/productStore";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
const wishlistStore = useWishlistStore();

const handleWishlist = () => {
  if (product.value) {
    wishlistStore.toggleWishlist({
      id: product.value.id,
      name: product.value.name,
      price: product.value.price,
      image_url: product.value.image_url,
      category: product.value.category
    });

    // Opsional: Beri notif kecil
    if (wishlistStore.isInWishlist(product.value.id)) {
      alert("❤️ Ditambahkan ke Wishlist");
    } else {
      alert("💔 Dihapus dari Wishlist");
    }
  }
};

const showShareModal = ref(false);
const copied = ref(false);

const shareUrl = computed(() => {
  return window.location.href;
});

// Fungsi Salin Link
const copyToClipboard = () => {
  navigator.clipboard.writeText(shareUrl.value);
  copied.value = true;

  // Reset teks tombol setelah 2 detik
  setTimeout(() => {
    copied.value = false;
  }, 2000);
};

const route = useRoute();
const productStore = useProductStore();
const cartStore = useCartStore();
const product = computed(() => productStore.currentProduct);

const whatsappSellerLink = computed(() => {
  const phoneNumber = "6281234567890"; // Ganti dengan nomor penjual yang sebenarnya
  const message = `Halo, saya tertarik dengan produk Anda: ${product.value.name}. Apakah masih tersedia?`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
});

const load = () => productStore.fetchProductById(route.params.id);
onMounted(load);
watch(() => route.params.id, load);

const handleAddToCart = () => {
  cartStore.addToCart({ ...product.value, image: product.value.image_url });
  alert("Berhasil ditambah ke keranjang!");
};
</script>
<style scoped>
  /* Animasi Fade untuk Backdrop */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Animasi Pop untuk Modal */
.animate-pop {
  animation: pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes pop {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

/* Style Icon Share */
.share-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1 / 1;
  border-radius: 1.25rem; /* rounded-2xl */
  transition: all 0.3s ease;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  margin-bottom: 1.5rem; /* Memberi ruang untuk teks label */
}

.share-icon:hover {
  transform: translateY(-5px);
  filter: brightness(1.1);
}

.share-icon span {
  width: max-content;
  white-space: nowrap;
}
</style>
