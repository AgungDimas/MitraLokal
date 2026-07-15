<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">Wishlist Saya</h1>

    <div v-if="wishlist.length === 0" class="text-gray-400 text-sm">
      Belum ada produk di wishlist 🤍
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="item in wishlist"
        :key="item.id"
        class="border rounded-xl p-4 flex gap-4 hover:shadow transition"
      >
        <!-- IMAGE -->
        <img
          :src="item.image"
          class="w-24 h-24 rounded-lg object-cover"
        />

        <!-- INFO -->
        <div class="flex-1">
          <h3 class="font-bold text-sm line-clamp-2">
            {{ item.name }}
          </h3>

          <p class="text-gray-500 text-xs mt-1">
            📍 {{ item.location }}
          </p>

          <p class="font-semibold mt-2">
            Rp {{ item.price.toLocaleString('id-ID') }}
          </p>

          <!-- ACTION -->
          <div class="flex gap-3 mt-3">
            <router-link
              :to="`/product/${item.id}`"
              class="text-sm text-indigo-700 font-semibold hover:underline"
            >
              Lihat Produk
            </router-link>

            <button
              @click="remove(item.id)"
              class="text-sm text-red-500 hover:underline"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useWishlistStore } from "@/stores/wishlistStore";

const wishlistStore = useWishlistStore();

const wishlist = computed(() => wishlistStore.items);

const remove = (id) => {
  wishlistStore.remove(id);
};
</script>
