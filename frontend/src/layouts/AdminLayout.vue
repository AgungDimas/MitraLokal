<template>
  <div class="min-h-screen flex bg-[#f8fafc]">
    <!-- SIDEBAR -->
    <aside class="w-64 bg-white border-r flex flex-col sticky top-0 h-screen shadow-sm z-20">

      <!-- LOGO SECTION (CLICKABLE TO HOME) -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 px-6 py-5 border-b border-gray-100 hover:bg-slate-50 transition-all duration-300 group"
      >
        <div class="relative">
          <img
            src="@/asset/images/logo.jpeg"
            alt="MitraLokal Logo"
            class="w-10 h-10 object-contain rounded-lg transition-transform group-hover:scale-110"
          />
          <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
        </div>

        <div class="leading-tight">
          <h1 class="text-sm font-black text-[#003366] tracking-tight group-hover:text-indigo-600 transition-colors">
            MitraLokal
          </h1>
          <p class="text-[10px] text-gray-400 uppercase font-bold tracking-[0.1em]">
            Admin Panel
          </p>
        </div>
      </RouterLink>

      <!-- NAVIGATION LINKS -->
      <nav class="flex-1 px-4 space-y-1 overflow-y-auto py-4 custom-scrollbar">
        <div>
          <p class="text-[11px] font-black text-slate-400 px-3 mb-3 uppercase tracking-[0.2em]">Master Data</p>

          <RouterLink to="/admin" class="menu-item" exact-active-class="active">
            <span class="icon">📊</span>
            <span>Dashboard</span>
          </RouterLink>

          <RouterLink to="/admin/products" class="menu-item" exact-active-class="active">
            <span class="icon">📦</span>
            <span>Produk UMKM</span>
          </RouterLink>

          <RouterLink to="/admin/users" class="menu-item" exact-active-class="active">
            <span class="icon">👥</span>
            <span>Manajemen User</span>
          </RouterLink>

          <RouterLink to="/admin/reports" class="menu-item" exact-active-class="active">
            <span class="icon">📝</span>
            <span>Laporan Statistik</span>
          </RouterLink>

          <RouterLink to="/admin/orders" class="menu-item" exact-active-class="active">
            <span class="icon">🛒</span>
            <span>Pesanan Masuk</span>
          </RouterLink>
        </div>

        <div class="pt-6">
          <p class="text-[11px] font-black text-slate-400 px-3 mb-3 uppercase tracking-[0.2em]">Sistem</p>
          <RouterLink to="/admin/settings" class="menu-item" exact-active-class="active">
            <span class="icon">⚙️</span>
            <span>Pengaturan</span>
          </RouterLink>
        </div>
      </nav>

      <!-- BOTTOM PROFILE SECTION (DYNAMIC FROM AUTH) -->
      <div class="p-4 bg-slate-50/80 border-t border-gray-100">
        <div class="flex items-center gap-3 mb-4 px-2">
          <div class="w-10 h-10 rounded-2xl bg-indigo-100 border-2 border-white shadow-sm overflow-hidden shrink-0">
            <img
              :src="auth.user?.avatar || 'https://i.pravatar.cc/100'"
              alt="Admin Profile"
              class="w-full h-full object-cover"
            />
          </div>

          <div class="overflow-hidden">
            <p class="text-xs font-black text-[#003366] truncate">
              {{ auth.user?.username || 'Admin MitraLokal' }}
            </p>
            <p class="text-[10px] text-gray-500 truncate font-medium">
              {{ auth.user?.email || 'admin@mitralokal.id' }}
            </p>
          </div>
        </div>

        <button
          @click="handleLogout"
          class="flex items-center gap-2 w-full px-4 py-3 text-[11px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300 active:scale-95"
        >
          <span>Keluar Aplikasi</span>
          <span class="ml-auto text-lg">→</span>
        </button>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 overflow-y-auto relative bg-[#f8fafc]">
      <!-- STICKY HEADER -->
      <header class="px-10 py-7 flex justify-between items-center bg-white/70 backdrop-blur-xl sticky top-0 z-10 border-b border-gray-100/50">
        <div>
          <nav class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
            Sistem Informasi / <span class="text-indigo-600">{{ activeRouteName }}</span>
          </nav>
          <h2 class="text-2xl font-black text-[#003366] tracking-tight">
            Halo, {{ firstName }}! 👋
          </h2>
        </div>

        <!-- Right Header Action (Optional) -->
        <div class="flex items-center gap-4">
          <button class="w-10 h-10 flex items-center justify-center bg-white border border-slate-100 rounded-xl shadow-sm text-slate-400 hover:text-indigo-600 transition-all">
            🔔
          </button>
        </div>
      </header>

      <!-- PAGE VIEW -->
      <div class="px-10 py-8">
        <router-view v-slot="{ Component }">
          <transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

// Mengambil nama depan saja untuk sapaan
const firstName = computed(() => {
  const fullname = auth.user?.username || 'Admin';
  return fullname.split(' ')[0];
});

// Mengambil nama rute aktif untuk breadcrumb
const activeRouteName = computed(() => {
  return route.name || 'Dashboard';
});

const handleLogout = () => {
  if (confirm("Apakah Anda yakin ingin keluar?")) {
    auth.logout();
    router.push('/login');
  }
};
</script>

<style scoped>
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 16px;
  color: #64748b;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 13px;
  font-weight: 700;
  text-transform: capitalize;
}

.menu-item:hover {
  background-color: #f8fafc;
  color: #003366;
  transform: translateX(5px);
}

.active {
  background-color: #dbeafe;
  color: #003366;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.icon {
  font-size: 18px;
  filter: grayscale(100%);
  opacity: 0.6;
  transition: all 0.3s;
}

.active .icon {
  filter: grayscale(0%);
  opacity: 1;
  transform: scale(1.1);
}

/* Page Transition */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: all 0.3s ease;
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
</style>
