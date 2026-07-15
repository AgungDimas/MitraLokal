<template>
  <div class="space-y-10 animate-fade-in pb-10">

    <!-- HEADER SECTION -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 class="text-3xl font-black text-[#003366] tracking-tight">Dashboard Overview</h1>
        <p class="text-sm text-slate-400 font-medium mt-1">Selamat datang kembali, Admin. Berikut ringkasan performa hari ini.</p>
      </div>
      <div class="flex items-center gap-4">
        <div class="hidden md:flex flex-col text-right">
          <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Update Terakhir</p>
          <p class="text-xs font-bold text-slate-700">04 Januari 2026, 18:30</p>
        </div>
        <div class="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm shadow-indigo-50">
          <CalendarIcon class="w-5 h-5 text-indigo-600" />
        </div>
      </div>
    </div>

    <!-- STAT CARDS (REAL-TIME DATA) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label"
        class="relative overflow-hidden bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500 group cursor-default">

        <div class="relative z-10 flex justify-between items-start mb-4">
          <div :class="`p-4 rounded-2xl ${stat.bgColor} ${stat.textColor} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner`">
            <component :is="stat.icon" class="w-6 h-6" />
          </div>
          <div class="flex flex-col items-end">
             <span class="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg">+12.5%</span>
          </div>
        </div>

        <div class="relative z-10">
          <p class="text-[11px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">{{ stat.label }}</p>
          <h2 class="text-3xl font-black text-slate-800 tracking-tight">{{ stat.value }}</h2>
        </div>

        <!-- Decorative Circle Background -->
        <div class="absolute -right-6 -bottom-6 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-indigo-50/50 transition-colors"></div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

      <!-- LEFT: RECENT ORDERS (TABLE LOOK) -->
      <div class="lg:col-span-8 bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div class="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <div>
            <h3 class="font-black text-slate-800 text-xl tracking-tight">Pesanan Terbaru</h3>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Log Transaksi Terkini</p>
          </div>
          <button class="px-5 py-2 text-xs font-black text-indigo-600 border-2 border-indigo-50 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
            Lihat Semua
          </button>
        </div>

        <div class="overflow-x-auto flex-1">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white">
                <th class="px-8 py-5">Customer</th>
                <th class="px-8 py-5">Item</th>
                <th class="px-8 py-5">Total</th>
                <th class="px-8 py-5">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr v-for="order in recentOrders" :key="order.id" class="group hover:bg-indigo-50/20 transition-all cursor-pointer">
                <td class="px-8 py-5">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-500 text-[10px] border border-white shadow-sm">
                      {{ order.user.charAt(0) }}{{ order.user.charAt(1) }}
                    </div>
                    <span class="font-bold text-slate-800">{{ order.user }}</span>
                  </div>
                </td>
                <td class="px-8 py-5 text-slate-500 font-medium">{{ order.product }}</td>
                <td class="px-8 py-5 font-black text-[#003366]">Rp{{ order.total.toLocaleString('id-ID') }}</td>
                <td class="px-8 py-5">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter bg-emerald-100 text-emerald-600 border border-emerald-200 shadow-sm">
                    Selesai
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- RIGHT: PRODUCTS & INCOME -->
      <div class="lg:col-span-4 space-y-10">

        <!-- TOP INCOME CARD -->
        <div class="bg-indigo-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
           <div class="relative z-10 flex flex-col h-full">
              <div class="flex justify-between items-start mb-6">
                <p class="text-indigo-300 text-[11px] font-black uppercase tracking-[0.2em]">Estimasi Omzet</p>
                <TrendingUpIcon class="w-6 h-6 text-emerald-400" />
              </div>
              <h2 class="text-4xl font-black mb-2">Rp12.5M</h2>
              <p class="text-indigo-200/60 text-[10px] font-medium leading-relaxed">
                Peningkatan volume penjualan 15% lebih tinggi dari periode Desember.
              </p>
           </div>
           <!-- Glass Backdrop Decor -->
           <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        </div>

        <!-- NEW PRODUCTS SIDEBAR -->
        <div class="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm">
          <div class="flex justify-between items-center mb-8">
            <h3 class="font-black text-slate-800 text-lg">Produk Baru</h3>
            <span class="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></span>
          </div>
          <div class="space-y-6">
            <div v-for="p in productStore.products.slice(0, 4)" :key="p.id" class="flex items-center gap-4 group cursor-pointer">
              <div class="relative shrink-0">
                <img :src="p.image_url" class="w-12 h-12 rounded-2xl object-cover shadow-sm group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-slate-800 truncate text-xs group-hover:text-indigo-600 transition-colors">{{ p.name }}</p>
                <p class="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{{ p.category || 'UMKM Bali' }}</p>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg group-hover:bg-indigo-50 text-slate-300 group-hover:text-indigo-600 transition-all">
                <ChevronRightIcon class="w-3 h-3" />
              </div>
            </div>
          </div>

          <router-link to="/admin/products" class="w-full block text-center mt-8 py-4 bg-slate-50 hover:bg-indigo-50 rounded-2xl text-[10px] font-black text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-all">
            Kelola Product
          </router-link>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useProductStore } from "@/stores/productStore";
import { useAuthStore } from "@/stores/authStore";
import {
  UsersIcon,
  PackageIcon,
  ShoppingCartIcon,
  TrendingUpIcon,
  CalendarIcon,
  ChevronRightIcon
} from 'lucide-vue-next';

const productStore = useProductStore();
const authStore = useAuthStore();

const stats = computed(() => [
  {
    label: 'Total User',
    value: authStore.allUsers.length.toLocaleString(),
    icon: UsersIcon,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    label: 'Total Produk',
    value: productStore.products.length,
    icon: PackageIcon,
    bgColor: 'bg-indigo-50',
    textColor: 'text-indigo-600'
  },
  {
    label: 'Pesanan Aktif',
    value: '40',
    icon: ShoppingCartIcon,
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600'
  },
  {
    label: 'Staff Tim',
    value: '4',
    icon: TrendingUpIcon,
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600'
  },
]);

const recentOrders = [
  { id: 1, user: 'Gung Dimas', product: 'Kopi Kintamani', total: 60000 },
  { id: 2, user: 'Kosmeek', product: 'Tas Anyaman', total: 700000 },
  { id: 3, user: 'Wayan Putu', product: 'Topeng Barong', total: 125000 },
];

onMounted(async () => {
  await productStore.fetchProducts();
  await authStore.fetchAllUsers();
});
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Custom Scrollbar for the table if needed */
.overflow-x-auto::-webkit-scrollbar {
  height: 4px;
}
.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #f1f5f9;
  border-radius: 10px;
}
</style>
