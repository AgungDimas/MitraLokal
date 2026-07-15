<template>
  <header class="fixed top-0 w-full z-50 transition-all duration-500">
    <div
      :class="[
        'w-full transition-all duration-300 backdrop-blur-md',
        isScrolled ? 'bg-white/80 shadow-sm border-b border-slate-100 py-2' : 'bg-transparent py-4'
      ]"
    >
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between">

        <!-- LOGO -->
        <router-link to="/" class="flex items-center group">
          <img
            src="/src/asset/images/image-removebg-preview.png"
            alt="MitraLokal"
            class="h-10 w-auto transition-transform group-hover:scale-105"
          />
        </router-link>

        <!-- DESKTOP NAVIGATION -->
        <nav class="hidden lg:flex items-center space-x-10 font-semibold text-slate-600">
          <router-link
            v-for="link in navLinks"
            :key="link.name"
            :to="link.href"
            class="relative py-2 transition-colors hover:text-indigo-600 group"
            active-class="text-indigo-600"
          >
            {{ link.name }}
            <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"
                  :class="{ 'w-full': $route.path === link.href }"></span>
          </router-link>
        </nav>

        <!-- RIGHT SECTION (SEARCH, CART, USER) -->
        <div class="flex items-center space-x-5">

          <!-- Search Bar -->
          <div class="hidden md:flex relative group">
            <input
              v-model="searchQuery"
              @keyup.enter="submitSearch"
              type="text"
              placeholder="Cari produk..."
              class="h-10 w-48 lg:w-64 bg-slate-100/50 rounded-2xl px-5 pr-10 text-sm border border-transparent
                     transition-all duration-300 focus:w-80
                     focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 focus:outline-none"
            />
            <SearchIcon class="absolute right-3 top-2.5 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          </div>

          <!-- Cart -->
          <router-link to="/cart" class="relative p-2 text-slate-600 hover:text-indigo-600 transition-all hover:scale-110">
            <ShoppingCartIcon class="w-6 h-6" />
            <span
              v-if="cartStore.totalItems > 0"
              class="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white shadow-lg"
            >
              {{ cartStore.totalItems }}
            </span>
          </router-link>

          <!-- User Profile / Login -->
          <div class="relative hidden md:block">
            <button
              v-if="isLoggedIn"
              @click="toggleUserMenu"
              class="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
            >
              <img
                :src="auth.user?.avatar || 'https://i.pravatar.cc/40'"
                class="h-8 w-8 rounded-full object-cover shadow-sm ring-1 ring-slate-200"
              />
              <ChevronDownIcon class="w-4 h-4 text-slate-400 transition-transform" :class="{'rotate-180': isUserMenuOpen}" />
            </button>

            <router-link
              v-else
              to="/login"
              class="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
            >
              Login
            </router-link>

            <!-- User Dropdown Menu -->
            <transition name="dropdown">
              <div
                v-if="isUserMenuOpen"
                class="absolute right-0 mt-3 w-64 bg-white rounded-[1.5rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden z-50"
              >
                <div class="px-5 py-4 border-b border-slate-50 bg-slate-50/50">
                  <p class="font-bold text-slate-800 truncate text-sm leading-tight">
                    {{ auth.user?.username || 'MitraLokal User' }}
                  </p>
                  <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">
                    Premium Member
                  </p>
                </div>

                <div class="p-2 space-y-1">
                  <router-link to="/profile" @click="isUserMenuOpen = false" class="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all">
                    <UserIcon class="w-4 h-4" /> Profil Saya
                  </router-link>

                  <router-link
                    v-if="auth.user?.role === 'admin'"
                    to="/admin"
                    @click="isUserMenuOpen = false"
                    class="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all"
                  >
                    <SettingsIcon class="w-4 h-4" /> Panel Admin
                  </router-link>

                  <div class="h-px bg-slate-100 my-1 mx-4"></div>

                  <button
                    @click="handleLogout"
                    class="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-all font-bold"
                  >
                    <LogOutIcon class="w-4 h-4" /> Keluar
                  </button>
                </div>
              </div>
            </transition>
          </div>

          <!-- Mobile Toggle -->
          <button @click="toggleMobileMenu" class="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
            <MenuIcon v-if="!isMobileMenuOpen" class="w-7 h-7" />
            <XIcon v-else class="w-7 h-7" />
          </button>

        </div>
      </div>
    </div>
  </header>

  <!-- MOBILE SIDEBAR -->
  <transition name="slide">
    <aside
      v-if="isMobileMenuOpen"
      class="fixed top-0 right-0 h-full w-80 bg-white z-[60] shadow-2xl lg:hidden flex flex-col"
    >
      <div class="p-6 flex items-center justify-between border-b border-slate-50">
        <img src="/src/asset/images/image.png" class="h-8 w-auto" />
        <button @click="toggleMobileMenu" class="p-2 bg-slate-50 rounded-xl text-slate-400">
          <XIcon class="w-6 h-6" />
        </button>
      </div>

      <div class="p-6 overflow-y-auto flex-1">
        <div class="flex items-center space-x-4 mb-10 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <img class="h-14 w-14 rounded-2xl border-2 border-white shadow-md object-cover" :src="auth.user?.avatar || 'https://i.pravatar.cc/100'" />
          <div>
            <p class="font-bold text-slate-800">
              {{ isLoggedIn ? (auth.user?.username || 'User') : 'Guest Account' }}
            </p>
            <p class="text-xs text-slate-400 font-medium">{{ isLoggedIn ? (auth.user?.role || '') : '' }}Verified</p>
          </div>
        </div>

        <nav class="space-y-2">
          <router-link
            v-for="link in navLinks" :key="link.name" :to="link.href" @click="toggleMobileMenu"
            class="flex items-center justify-between p-4 rounded-2xl text-slate-600 font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100"
          >
            {{ link.name }}
            <ChevronRightIcon class="w-4 h-4 opacity-30" />
          </router-link>
        </nav>
      </div>

      <div class="p-6 border-t border-slate-50">
        <button v-if="isLoggedIn" @click="handleLogout" class="w-full flex items-center justify-center gap-3 py-4 text-red-500 font-black text-sm uppercase tracking-widest bg-red-50 rounded-2xl transition-all">
          <LogOutIcon class="w-5 h-5" /> Keluar
        </button>
        <router-link v-else to="/login" @click="toggleMobileMenu" class="w-full block text-center py-4 bg-indigo-600 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-100">
          Login Sekarang
        </router-link>
      </div>
    </aside>
  </transition>

  <!-- Overlay -->
  <transition name="fade">
    <div v-if="isMobileMenuOpen" class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 lg:hidden" @click="toggleMobileMenu"></div>
  </transition>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cartStore";
import { useAuthStore } from "@/stores/authStore";
import { storeToRefs } from "pinia";


// ================= ICONS =================
import {
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
  MenuIcon,
  XIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from "lucide-vue-next";

// ================= STORES & ROUTER =================
const router = useRouter();
const cartStore = useCartStore();
const auth = useAuthStore();

// ================= STATE =================
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const isUserMenuOpen = ref(false);
const searchQuery = ref("");

// ================= AUTH STATE =================
const { user, isLoggedIn } = storeToRefs(auth);


// ================= NAV LINKS =================
const navLinks = [
  { name: "Product", href: "/product" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

// ================= METHODS =================
const submitSearch = () => {
  if (!searchQuery.value.trim()) return;

  router.push({
    path: "/product",
    query: { search: searchQuery.value }
  });

  isMobileMenuOpen.value = false;
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const toggleUserMenu = () => {
  if (!isLoggedIn.value) return;
  isUserMenuOpen.value = !isUserMenuOpen.value;
};

const handleLogout = () => {
  auth.logout();

  isUserMenuOpen.value = false;
  isMobileMenuOpen.value = false;

  router.push("/login");
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

// ================= LIFECYCLE =================
onMounted(async () => {
  // Pastikan user dimuat dari localStorage saat refresh
  await auth.loadUser();
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

// ================= WATCHERS =================
// Tutup dropdown kalau user logout
watch(isLoggedIn, (loggedIn) => {
  if (!loggedIn) {
    isUserMenuOpen.value = false;
  }
});
</script>


<style scoped>
/* Transisi Dropdown User Menu */
.dropdown-enter-active, .dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  transform-origin: top right;
}
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

/* Transisi Mobile Sidebar */
.slide-enter-active, .slide-leave-active { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }

/* Fade untuk Overlay */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

header {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
