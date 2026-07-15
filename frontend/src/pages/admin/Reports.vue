<template>
  <div class="space-y-8 animate-fade-in pb-10">
    <!-- HEADER -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-black text-[#003366]">Laporan Analitik</h1>
        <p class="text-sm text-slate-400 font-medium">Laporan mendalam performa ekosistem MitraLokal.</p>
      </div>
      <div class="flex gap-2">
        <button class="px-5 py-2.5 bg-white border border-slate-100 rounded-2xl text-xs font-bold text-slate-600 shadow-sm hover:bg-slate-50 transition-all">
          📥 Export PDF
        </button>
        <button class="px-5 py-2.5 bg-[#003366] rounded-2xl text-xs font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-900 transition-all">
          📅 Filter Periode
        </button>
      </div>
    </div>

    <!-- SUMMARY ROW -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="item in summary" :key="item.label" class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{{ item.label }}</p>
        <div class="flex items-end gap-3">
          <h2 class="text-3xl font-black text-slate-800">{{ item.value }}</h2>
          <span :class="item.isUp ? 'text-emerald-500' : 'text-red-500'" class="text-xs font-bold mb-1">
            {{ item.isUp ? '↑' : '↓' }} {{ item.percent }}%
          </span>
        </div>
      </div>
    </div>

    <!-- CHARTS SECTION -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Omzet per Bulan -->
      <div class="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
        <h3 class="font-black text-slate-800 mb-6 flex items-center gap-2">
          <TrendingUpIcon class="w-5 h-5 text-indigo-600" />
          Pertumbuhan Omzet (2025)
        </h3>
        <div class="h-64 flex items-center justify-center bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100">
           <!-- Placeholder Grafik - Nanti diisi Chart.js -->
           <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">[ Line Chart: Omzet Bulanan ]</p>
        </div>
      </div>

      <!-- Distribusi Kategori -->
      <div class="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
        <h3 class="font-black text-slate-800 mb-6 flex items-center gap-2">
          <PieChartIcon class="w-5 h-5 text-indigo-600" />
          Populer Kategori
        </h3>
        <div class="flex flex-col md:flex-row items-center gap-8">
          <div class="w-40 h-40 rounded-full border-[15px] border-indigo-600 flex items-center justify-center">
            <span class="text-xl font-black text-[#003366]">75%</span>
          </div>
          <div class="space-y-3 flex-1 w-full">
            <div v-for="cat in categories" :key="cat.name" class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div :class="cat.color" class="w-2 h-2 rounded-full"></div>
                <span class="text-xs font-bold text-slate-600">{{ cat.name }}</span>
              </div>
              <span class="text-xs font-black text-slate-800">{{ cat.val }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- BOTTOM ROW: TOP PRODUCTS ANALYTICS -->
    <div class="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="p-8 border-b border-slate-50">
        <h3 class="font-black text-slate-800 text-lg">Analisis Produk Terlaris</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-slate-50/50 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <tr>
              <th class="px-8 py-5">Produk</th>
              <th class="px-8 py-5">Unit Terjual</th>
              <th class="px-8 py-5">Gross Revenue</th>
              <th class="px-8 py-5 text-center">Stok Sisa</th>
              <th class="px-8 py-5 text-center">Status</th>
            </tr>
          </thead>
          <tbody class="text-sm divide-y divide-slate-50">
            <tr v-for="p in topProductStats" :key="p.name" class="hover:bg-indigo-50/20 transition-all">
              <td class="px-8 py-5 font-bold text-slate-800">{{ p.name }}</td>
              <td class="px-8 py-5 text-slate-500 font-medium">{{ p.sold }} pcs</td>
              <td class="px-8 py-5 font-black text-[#003366]">Rp{{ p.revenue.toLocaleString('id-ID') }}</td>
              <td class="px-8 py-5 text-center font-bold">{{ p.stock }}</td>
              <td class="px-8 py-5 text-center">
                <span :class="p.stock < 20 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'" class="px-3 py-1 rounded-full text-[9px] font-black uppercase">
                  {{ p.stock < 20 ? 'Restock' : 'Aman' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { TrendingUpIcon, PieChartIcon } from 'lucide-vue-next';

const summary = [
  { label: 'Rata-rata Order', value: 'Rp145.000', percent: '5.2', isUp: true },
  { label: 'Conversion Rate', value: '3.45%', percent: '1.1', isUp: true },
  { label: 'Laba Bersih', value: 'Rp4.2M', percent: '0.4', isUp: false },
];

const categories = [
  { name: 'Kuliner', val: 45, color: 'bg-indigo-600' },
  { name: 'Kerajinan', val: 30, color: 'bg-indigo-400' },
  { name: 'Fashion', val: 15, color: 'bg-indigo-200' },
  { name: 'Lainnya', val: 10, color: 'bg-slate-200' },
];

const topProductStats = [
  { name: 'Topeng Barong Premium', sold: 120, revenue: 7200000, stock: 15 },
  { name: 'Kopi Arabika Kintamani', sold: 85, revenue: 5100000, stock: 42 },
  { name: 'Tas Anyaman Lokal', sold: 64, revenue: 44800000, stock: 8 },
];
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
