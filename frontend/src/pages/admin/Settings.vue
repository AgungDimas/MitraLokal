<template>
  <div class="space-y-8 animate-fade-in pb-12">
    <!-- HEADER -->
    <div>
      <h1 class="text-3xl font-black text-[#003366] tracking-tight">Pengaturan Sistem</h1>
      <p class="text-sm text-slate-400 font-medium">Kelola konfigurasi platform MitraLokal Anda di sini.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

      <!-- LEFT: NAVIGATION TABS -->
      <aside class="lg:col-span-3 space-y-2">
        <button
          v-for="tab in tabs" :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300',
            activeTab === tab.id
              ? 'bg-[#003366] text-white shadow-xl shadow-indigo-100 scale-[1.02]'
              : 'bg-white text-slate-400 hover:bg-slate-50 hover:text-slate-600 border border-slate-100'
          ]"
        >
          <component :is="tab.icon" class="w-5 h-5" />
          {{ tab.name }}
        </button>
      </aside>

      <!-- RIGHT: FORM CONTENT -->
      <div class="lg:col-span-9 bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">

        <!-- Tab 1: Profil Toko -->
        <div v-if="activeTab === 'general'" class="p-8 md:p-12 space-y-10">
          <!-- LOGO SECTION -->
          <div class="flex items-center gap-6 pb-8 border-b border-slate-50">
            <div class="relative group">
              <div class="w-24 h-24 rounded-[2rem] bg-slate-50 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                <!-- MENGGUNAKAN LOGO MITRA LOKAL SEBAGAI DEFAULT -->
                <img :src="previewLogo || defaultLogo" class="w-full h-full object-cover" alt="Logo MitraLokal" />
              </div>
              <label class="absolute -bottom-2 -right-2 bg-[#003366] text-white p-2 rounded-xl cursor-pointer shadow-lg hover:scale-110 transition-transform">
                <CameraIcon class="w-4 h-4" />
                <input type="file" class="hidden" @change="handleLogoUpload" accept="image/*" />
              </label>
            </div>
            <div>
              <h3 class="font-black text-slate-800 text-lg">Logo MitraLokal</h3>
              <p class="text-xs text-slate-400 font-medium">Logo ini akan muncul di Header dan Laporan.</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nama Platform</label>
              <input v-model="form.siteName" type="text" class="setting-input" />
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Support</label>
              <input v-model="form.adminEmail" type="email" class="setting-input" />
            </div>
            <div class="space-y-2 md:col-span-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Slogan Utama</label>
              <input v-model="form.slogan" type="text" placeholder="Dukung Karya Lokal dari Hati" class="setting-input" />
            </div>
            <div class="space-y-2 md:col-span-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Deskripsi Meta (SEO)</label>
              <textarea v-model="form.description" rows="3" class="setting-input resize-none"></textarea>
            </div>
          </div>
        </div>

        <!-- Tab 2: Keamanan (Sama seperti sebelumnya) -->
        <div v-if="activeTab === 'security'" class="p-8 md:p-12 space-y-10">
          <div class="bg-amber-50 border border-amber-100 p-6 rounded-[2rem] flex gap-4">
            <ShieldAlertIcon class="w-6 h-6 text-amber-600 shrink-0" />
            <p class="text-xs text-amber-700 leading-relaxed font-medium">
              Gunakan kombinasi password yang kuat untuk menjaga integritas data UMKM di platform MitraLokal.
            </p>
          </div>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password Lama</label>
              <input type="password" class="setting-input" placeholder="••••••••" />
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password Baru</label>
                <input type="password" class="setting-input" placeholder="••••••••" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Konfirmasi Password</label>
                <input type="password" class="setting-input" placeholder="••••••••" />
              </div>
            </div>
          </div>
        </div>

        <!-- FOOTER: SAVE BUTTON -->
        <div class="px-8 py-6 bg-slate-50/50 border-t border-slate-50 flex justify-end gap-4">
          <button class="px-8 py-3 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Batal</button>
          <button
            @click="saveChanges"
            :disabled="isSaving"
            class="px-10 py-3 bg-[#003366] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-900 transition-all active:scale-95 disabled:opacity-50"
          >
            <span v-if="!isSaving">Simpan Perubahan</span>
            <span v-else>💾 Menyimpan...</span>
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
// IMPORT LOGO ANDA SECARA LANGSUNG
import defaultLogo from '@/asset/images/logo.jpeg';

import {
  StoreIcon,
  ShieldCheckIcon,
  BellIcon,
  GlobeIcon,
  CameraIcon,
  ShieldAlertIcon
} from 'lucide-vue-next';

const activeTab = ref('general');
const isSaving = ref(false);
const previewLogo = ref(null);

const tabs = [
  { id: 'general', name: 'Profil Toko', icon: StoreIcon },
  { id: 'security', name: 'Keamanan', icon: ShieldCheckIcon },
  { id: 'notif', name: 'Notifikasi', icon: BellIcon },
  { id: 'system', name: 'Sistem', icon: GlobeIcon },
];

const form = ref({
  siteName: 'MitraLokal',
  adminEmail: 'admin@mitralokal.id',
  slogan: 'Dukung Karya Lokal dari Hati',
  description: 'MitraLokal adalah platform marketplace khusus UMKM Bali yang mengutamakan kualitas pengrajin lokal.'
});

const handleLogoUpload = (e) => {
  const file = e.target.files[0];
  if (file) {
    previewLogo.value = URL.createObjectURL(file);
  }
};

const saveChanges = () => {
  isSaving.value = true;
  setTimeout(() => {
    isSaving.value = false;
    alert("✨ Pengaturan MitraLokal berhasil diperbarui!");
  }, 1500);
};
</script>

<style scoped>
/* Menghindari @apply agar aman di Tailwind v4 */
.setting-input {
  width: 100%;
  padding: 1rem 1.5rem;
  background-color: #f8fafc;
  border: 1px solid #f1f5f9;
  border-radius: 1.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
  outline: none;
  transition: all 0.3s ease;
}

.setting-input:focus {
  background-color: white;
  border-color: #e0e7ff;
  box-shadow: 0 0 0 4px #f5f3ff;
}

.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
