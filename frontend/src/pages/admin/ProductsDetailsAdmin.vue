<template>
  <AdminLayout>
    <!-- HEADER -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">Detail Produk</h1>
        <p class="text-sm text-gray-500">
          Produk / Detail Produk
        </p>
      </div>

      <div class="flex gap-2">
        <button
          class="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
        >
          Kembali
        </button>

        <button
          class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Edit Produk
        </button>
      </div>
    </div>

    <!-- CONTENT -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- FOTO PRODUK -->
      <div class="bg-white rounded-xl p-4 border">
        <p class="text-sm font-medium text-gray-700 mb-3">
          Foto Produk
        </p>

        <img
          :src="product.foto_produk"
          alt="Foto Produk"
          class="w-full h-64 object-cover rounded-lg border"
        />
      </div>

      <!-- INFORMASI PRODUK -->
      <div class="lg:col-span-2 bg-white rounded-xl p-6 border">
        <h2 class="text-xl font-semibold text-gray-800 mb-2">
          {{ product.nama_produk }}
        </h2>

        <p class="text-gray-500 mb-6">
          {{ product.deskripsi }}
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-xs text-gray-500">Kategori</p>
            <p class="font-semibold text-gray-800">
              {{ product.kategori }}
            </p>
          </div>

          <div>
            <p class="text-xs text-gray-500">Harga</p>
            <p class="font-semibold text-gray-800">
              Rp {{ product.harga }}
            </p>
          </div>

          <div>
            <p class="text-xs text-gray-500">Stok</p>
            <p class="font-semibold text-gray-800">
              {{ product.stok }}
            </p>
          </div>

          <div>
            <p class="text-xs text-gray-500">Status</p>
            <span
              class="inline-block px-3 py-1 rounded-full text-xs"
              :class="product.stok > 0
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'"
            >
              {{ product.stok > 0 ? 'Aktif' : 'Habis' }}
            </span>
          </div>
        </div>

        <!-- ACTION -->
        <div class="flex gap-3 mt-8">
          <button
            class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref } from "vue";

/**
 * Dummy data dulu
 * Nanti tinggal ganti pakai API (axios/fetch)
 */
const product = ref({
  produk_id: 1,
  nama_produk: "Kopi Arabika Bali",
  kategori: "Minuman",
  deskripsi:
    "Produk kopi khas Bali dengan aroma kuat dan rasa seimbang, cocok untuk pecinta kopi nusantara.",
  harga: "45000",
  stok: 32,
  foto_produk: "@/src/asset/images/product/kopi-arabika.jpg",
});
</script>
