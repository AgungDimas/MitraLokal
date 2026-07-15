<template>
  <div class="bg-white rounded-[2rem] border border-slate-100 p-4 shadow-sm hover:shadow-xl hover:shadow-indigo-100 transition-all group cursor-pointer">
    <!-- Gambar Produk -->
    <div class="relative aspect-square overflow-hidden rounded-[1.5rem] mb-4 bg-slate-50">
      <img
        :src="product.image_url || 'https://placehold.co/400'"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-indigo-600 shadow-sm">
        {{ product.category }}
      </span>
    </div>

    <!-- Info Produk -->
    <div class="px-2">
      <h3 class="font-bold text-slate-800 truncate mb-1 text-lg group-hover:text-indigo-600 transition-colors">
        {{ product.name }}
      </h3>
      <div class="flex items-center justify-between mt-3">
        <p class="text-indigo-600 font-black text-xl">
          Rp {{ Number(product.price).toLocaleString('id-ID') }}
        </p>
        <button class="bg-slate-900 text-white p-2.5 rounded-xl hover:bg-indigo-600 transition-all active:scale-90 shadow-lg shadow-slate-200">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['product']);
</script>
