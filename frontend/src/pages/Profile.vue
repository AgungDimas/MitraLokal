<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-28 pb-20 font-sans">
    <div class="max-w-6xl mx-auto px-4">

      <div class="flex flex-col lg:flex-row gap-10 items-start">

        <!-- ================= SIDEBAR NAVIGATION ================= -->
        <aside class="w-full lg:w-1/3 space-y-6">
          <!-- User Summary Card -->
          <div class="bg-white rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 text-center">
            <div class="relative w-32 h-32 mx-auto mb-6">
              <img
                :src="auth.user?.avatar || 'https://i.pravatar.cc/150'"
                class="w-full h-full rounded-[2.5rem] object-cover border-4 border-white shadow-xl"
              />
              <div class="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg border-4 border-white">
                <CameraIcon class="w-4 h-4" />
              </div>
            </div>
            <h2 class="text-xl font-black text-slate-800 uppercase tracking-tight">{{ auth.user?.username || 'User MitraLokal' }}</h2>
            <p class="text-sm text-slate-400 font-medium mb-6">{{ auth.user?.email }}</p>

            <div class="flex justify-center gap-3">
              <span class="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                {{ auth.user?.role || 'Member' }}
              </span>
              <span class="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                Verified
              </span>
            </div>
          </div>

          <!-- Navigation Menu -->
          <div class="bg-white rounded-[2.5rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
            <nav class="space-y-2">
              <button
                v-for="item in menuItems" :key="item.name"
                @click="activeMenu = item.id"
                :class="[
                  'w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold text-sm',
                  activeMenu === item.id
                    ? 'bg-[#003366] text-white shadow-lg shadow-indigo-100 scale-[1.02]'
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                ]"
              >
                <component :is="item.icon" class="w-5 h-5" />
                {{ item.name }}
              </button>
            </nav>
          </div>
        </aside>

        <!-- ================= MAIN CONTENT AREA ================= -->
        <main class="w-full lg:flex-1 space-y-8">

          <!-- Personal Information Card -->
          <section class="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 animate-fade-in">
            <div class="flex items-center justify-between mb-10">
              <div>
                <h3 class="text-2xl font-black text-[#003366]">Informasi Pribadi</h3>
                <p class="text-sm text-slate-400 font-medium">Kelola detail akun dan alamat pengiriman Anda.</p>
              </div>
              <UserIcon class="w-8 h-8 text-slate-100" />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div v-for="field in profileFields" :key="field.label" class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">{{ field.label }}</label>
                <input
                  v-model="profileData[field.key]"
                  type="text"
                  class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-semibold text-slate-700 shadow-sm"
                />
              </div>
            </div>

            <div class="flex justify-end mt-10">
              <button
                @click="handleSave"
                class="px-10 py-4 bg-[#003366] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-900 transition-all active:scale-95"
              >
                Simpan Profil
              </button>
            </div>
          </section>

          <!-- Security Card -->
          <section class="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 animate-fade-in">
            <div class="flex items-center justify-between mb-10">
              <div>
                <h3 class="text-2xl font-black text-[#003366]">Keamanan Akun</h3>
                <p class="text-sm text-slate-400 font-medium">Perbarui kata sandi Anda secara berkala.</p>
              </div>
              <ShieldCheckIcon class="w-8 h-8 text-slate-100" />
            </div>

            <div class="space-y-6">
              <div v-for="field in passwordFields" :key="field.label" class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">{{ field.label }}</label>
                <input
                  v-model="passwordData[field.key]"
                  type="password"
                  placeholder="••••••••"
                  class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-semibold text-slate-700 shadow-sm"
                />
              </div>
            </div>

            <div class="flex justify-end mt-10">
              <button
                @click="handleChangePassword"
                class="px-10 py-4 border-2 border-slate-100 text-slate-700 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
              >
                Ganti Kata Sandi
              </button>
            </div>
          </section>

        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import {
  UserIcon,
  ShoppingCartIcon,
  HeartIcon,
  StarIcon,
  CameraIcon,
  ShieldCheckIcon
} from 'lucide-vue-next';

const auth = useAuthStore();
const activeMenu = ref('profile');

const menuItems = [
  { id: 'profile', name: 'Profile Account', icon: UserIcon },
  { id: 'cart', name: 'My Shopping Cart', icon: ShoppingCartIcon },
  { id: 'wishlist', name: 'My Wishlist', icon: HeartIcon },
  { id: 'review', name: 'My Reviews', icon: StarIcon },
];

const profileData = reactive({
  username: auth.user?.username || 'Guest',
  email: auth.user?.email || '',
  phone: '081234567891',
  address: 'Denpasar, Bali'
});

const profileFields = [
  { label: 'Username', key: 'username' },
  { label: 'Email Address', key: 'email' },
  { label: 'Phone Number', key: 'phone' },
  { label: 'Home Address', key: 'address' },
];

const passwordData = reactive({
  current: '',
  new: '',
  confirm: ''
});

const passwordFields = [
  { label: 'Current Password', key: 'current' },
  { label: 'New Password', key: 'new' },
  { label: 'Confirmation Password', key: 'confirm' },
];

const handleSave = () => {
  alert('✨ Profil Anda berhasil diperbarui!');
};

const handleChangePassword = () => {
  if (passwordData.new !== passwordData.confirm) {
    alert('Password konfirmasi tidak cocok!');
    return;
  }
  alert('🔑 Kata sandi berhasil diganti!');
};
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Custom shadow untuk efek premium */
section, aside > div {
  box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.03);
}
</style>
