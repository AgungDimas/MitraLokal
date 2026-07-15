<script setup>
import { ref } from 'vue';
import { googleTokenLogin } from 'vue3-google-login'
import axios from 'axios';
import { useRouter } from 'vue-router';
import { MailIcon, LockIcon, Loader2Icon, ArrowRightIcon } from 'lucide-vue-next';

import { useAuthStore } from '@/stores/authStore';
const auth = useAuthStore();

const router = useRouter();

const email = ref('');
const password = ref('');
const isLoading = ref(false);
const errorMessage = ref('');


const loginWithGoogle = async () => {
  try {
    // 1. Dapatkan token dari Google
    const response = await googleTokenLogin();
    isLoading.value = true;

    // 2. Kirim token ke BACKEND untuk verifikasi & ambil data user
    // Jangan hanya simpan token di localStorage, tapi verifikasi dulu
    const res = await axios.post('http://localhost:3000/api/auth/google', {
      token: response.access_token
    });

    // 3. Panggil fungsi login di Pinia Store agar Navbar otomatis update
    auth.loginWithGoogle(res.data.user, res.data.token);

    // 4. Redirect
    router.push('/');
  } catch (err) {
    console.error('Login Google gagal', err);
    errorMessage.value = "Gagal login dengan Google";
  } finally {
    isLoading.value = false;
  }
}

const handleLogin = async () => {
  if (isLoading.value) return;
  try {
    isLoading.value = true;
    errorMessage.value = '';

    // Panggil fungsi login yang ada di authStore (jangan axios langsung di sini)
    // agar state user di Pinia terisi secara reaktif
    const result = await auth.login(email.value, password.value);

    if (result.success) {
      router.push('/');
    } else {
      errorMessage.value = result.message || 'Login gagal';
    }
  } catch (error) {
    errorMessage.value = 'Gagal terhubung ke server.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex bg-white font-sans">

    <!-- LEFT SIDE: BRANDING & INSPIRATION -->
    <div class="hidden lg:flex lg:w-[55%] relative overflow-hidden">
      <!-- Background Image (Ganti URL dengan gambar UMKM/Bali yang estetik) -->
      <img
        src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1638&auto=format&fit=crop"
        class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
        alt="Bali Craft"
      />
      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-tr from-indigo-900/90 via-indigo-900/40 to-transparent"></div>

      <!-- Floating Content -->
      <div class="relative z-10 m-16 self-end max-w-lg">
        <div class="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-[2.5rem] shadow-2xl">
          <h1 class="text-5xl font-black text-white mb-6 leading-tight">
            Dukung <span class="text-indigo-300">Karya Lokal</span> Dari Hati.
          </h1>
          <p class="text-indigo-100 text-lg leading-relaxed opacity-90">
            Setiap produk menceritakan kisah. Masuk untuk menjelajahi keunikan UMKM pilihan di seluruh pelosok negeri.
          </p>
          <div class="mt-8 flex items-center gap-4">
            <div class="flex -space-x-3">
              <img v-for="i in 3" :key="i" :src="`https://i.pravatar.cc/100?img=${i+10}`" class="w-10 h-10 rounded-full border-2 border-indigo-800" />
            </div>
            <p class="text-sm text-indigo-200 font-medium">+1.2k Partners bergabung hari ini</p>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT SIDE: LOGIN FORM -->
    <div class="w-full lg:w-[45%] flex items-center justify-center p-8 bg-[#FDFDFD]">
      <div class="w-full max-w-md">

        <!-- LOGO -->
        <div class="flex justify-center mb-10">
          <router-link to="/">
            <img src="/src/asset/images/image.png" class="h-10 w-auto transition-transform hover:scale-110" alt="Logo" />
          </router-link>
        </div>

        <!-- HEADER -->
        <div class="text-center mb-10">
          <h2 class="text-3xl font-black text-slate-900 mb-2 tracking-tight">Selamat Datang</h2>
          <p class="text-slate-400 font-medium">Silakan masuk ke akun Anda untuk melanjutkan</p>
        </div>

        <!-- ALERT ERROR -->
        <Transition name="fade">
          <div v-if="errorMessage" class="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center gap-3">
            <span class="text-lg">⚠️</span>
            {{ errorMessage }}
          </div>
        </Transition>

        <!-- FORM -->
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
            <div class="relative group">
              <MailIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
              <input
                v-model="email"
                type="email"
                placeholder="you@example.com"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium shadow-sm"
                required
              />
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center px-1">
              <label class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Password</label>
              <a href="#" class="text-[10px] font-black uppercase tracking-wider text-indigo-600 hover:text-indigo-700">Lupa Password?</a>
            </div>
            <div class="relative group">
              <LockIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
              <input
                v-model="password"
                type="password"
                placeholder="••••••••"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium shadow-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-4 bg-indigo-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-800 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <Loader2Icon v-if="isLoading" class="w-5 h-5 animate-spin" />
            <span v-else>Sign In</span>
            <ArrowRightIcon v-if="!isLoading" class="w-4 h-4" />
          </button>
        </form>

        <!-- DIVIDER -->
        <div class="relative my-10">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-100"></div></div>
          <div class="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
            <span class="bg-[#FDFDFD] px-4">Atau Lanjutkan Dengan</span>
          </div>
        </div>

        <!-- SOCIAL LOGIN -->
        <button
          type="button"
          class="w-full py-4 flex items-center justify-center gap-3 border border-slate-200 rounded-2xl bg-white hover:bg-slate-50 transition-all font-bold text-slate-700 text-sm shadow-sm"
          @click="loginWithGoogle"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            class="h-5 w-5"
          />
          Google Account
        </button>


        <!-- FOOTER -->
        <p class="text-center text-sm text-slate-400 font-medium mt-12">
          Belum bergabung?
          <router-link
            to="/register"
            class="text-indigo-600 font-black hover:underline underline-offset-4 ml-1 transition-all"
          >
            Sign Up Sekarang
          </router-link>
        </p>

      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

input::placeholder {
  color: #CBD5E1;
  font-weight: 400;
}
</style>
