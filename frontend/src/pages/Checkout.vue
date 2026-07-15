<template>
  <main class="max-w-7xl mx-auto px-4 pt-32 pb-20 min-h-screen bg-[#FDFDFD] font-sans">

    <!-- HEADER -->
    <header class="mb-12 text-slate-900">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-4">
        <ShieldCheckIcon class="w-3 h-3" /> Secure Checkout
      </div>
      <h1 class="text-4xl font-black tracking-tight">Selesaikan Pesanan</h1>
      <p class="text-slate-400 mt-2 font-medium">Satu langkah lagi untuk mendukung UMKM lokal pilihanmu.</p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

      <!-- ================= LEFT SECTION (FORMS) ================= -->
      <div class="lg:col-span-8 space-y-10">

        <!-- 1. ALAMAT PENGIRIMAN -->
        <section class="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold">1</div>
            <h2 class="text-xl font-black text-slate-800">Detail Pengiriman</h2>
          </div>

          <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nama Lengkap</label>
                <input v-model="form.name" type="text" placeholder="Nama penerima..."
                       class="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nomor WhatsApp</label>
                <input v-model="form.phone" type="tel" placeholder="0812..."
                       class="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Alamat Lengkap</label>
              <textarea v-model="form.address" rows="3" placeholder="Nama jalan, nomor rumah, detail lokasi..."
                        class="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700"></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Kota / Kabupaten</label>
                <input v-model="form.city" type="text" placeholder="Denpasar..."
                       class="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Kode Pos</label>
                <input v-model="form.postalCode" type="text" placeholder="80xxx"
                       class="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700" />
              </div>
            </div>
          </div>
        </section>

        <!-- 2. METODE PENGIRIMAN -->
        <section class="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold">2</div>
            <h2 class="text-xl font-black text-slate-800">Opsi Pengiriman</h2>
          </div>

          <div class="grid grid-cols-1 gap-4">
            <label v-for="option in shippingOptions" :key="option.id"
              :class="[
                'flex items-center justify-between p-6 border-2 rounded-3xl cursor-pointer transition-all hover:bg-slate-50/50',
                selectedShipping === option.id ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50 shadow-sm' : 'border-slate-50'
              ]">
              <input type="radio" name="shipping" :value="option.id" v-model="selectedShipping" class="hidden" />
              <div class="flex items-center gap-4">
                <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center transition-colors', selectedShipping === option.id ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400']">
                  <TruckIcon v-if="option.id !== 'pickup'" class="w-6 h-6" />
                  <MapPinIcon v-else class="w-6 h-6" />
                </div>
                <div>
                  <p class="font-black text-slate-800">{{ option.name }}</p>
                  <p class="text-xs text-slate-400 font-medium">{{ option.desc }}</p>
                </div>
              </div>
              <span class="font-black text-slate-900">
                {{ option.price === 0 ? 'Gratis' : 'Rp ' + option.price.toLocaleString() }}
              </span>
            </label>
          </div>
        </section>

        <!-- 3. METODE PEMBAYARAN -->
        <section class="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold">3</div>
            <h2 class="text-xl font-black text-slate-800">Metode Pembayaran</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label :class="[
                'p-8 border-2 rounded-[2rem] cursor-pointer transition-all text-center flex flex-col items-center',
                selectedPayment === 'midtrans' ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50 shadow-sm' : 'border-slate-50 hover:bg-slate-50/50'
              ]">
              <input type="radio" name="payment" value="midtrans" v-model="selectedPayment" class="hidden" />
              <CreditCardIcon :class="['w-8 h-8 mb-4 transition-colors', selectedPayment === 'midtrans' ? 'text-indigo-600' : 'text-slate-300']" />
              <p class="font-black text-slate-800">Pembayaran Instan</p>
              <p class="text-[10px] text-slate-400 uppercase font-bold tracking-tighter mt-1">QRIS, VA, Kartu Kredit</p>
            </label>

            <label :class="[
                'p-8 border-2 rounded-[2rem] cursor-pointer transition-all text-center flex flex-col items-center',
                selectedPayment === 'cod' ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50 shadow-sm' : 'border-slate-50 hover:bg-slate-50/50'
              ]">
              <input type="radio" name="payment" value="cod" v-model="selectedPayment" class="hidden" />
              <HandCoinsIcon :class="['w-8 h-8 mb-4 transition-colors', selectedPayment === 'cod' ? 'text-indigo-600' : 'text-slate-300']" />
              <p class="font-black text-slate-800">Bayar di Tempat</p>
              <p class="text-[10px] text-slate-400 uppercase font-bold tracking-tighter mt-1">Khusus Area Bali</p>
            </label>
          </div>
        </section>
      </div>

      <!-- ================= RIGHT SECTION (SUMMARY) ================= -->
      <aside class="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
        <div class="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-xl shadow-slate-200/50">
          <h2 class="text-xl font-black text-slate-800 mb-8">Ringkasan Pesanan</h2>

          <div class="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
            <div v-for="item in cartItems" :key="item.id" class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden shrink-0 border border-slate-100">
                <img :src="item.image" class="w-full h-full object-cover" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-bold text-slate-800 truncate">{{ item.name }}</p>
                <p class="text-xs text-slate-400 font-bold">Qty: {{ item.quantity }}</p>
              </div>
              <p class="text-sm font-black text-slate-900">Rp{{ (item.price * item.quantity).toLocaleString() }}</p>
            </div>
          </div>

          <div class="space-y-4 border-t border-slate-50 pt-8">
            <div class="flex justify-between text-sm font-bold text-slate-400">
              <span>Subtotal</span>
              <span class="text-slate-700">Rp{{ totalPrice.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-slate-400">
              <span>Pengiriman</span>
              <span class="text-slate-700">Rp{{ shippingCost.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-slate-400 border-b border-dashed border-slate-100 pb-4">
              <span>Layanan</span>
              <span class="text-slate-700">Rp1.000</span>
            </div>

            <div class="pt-2">
              <p class="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Total Pembayaran</p>
              <p class="text-3xl font-black text-slate-900">Rp{{ (totalPrice + shippingCost + 1000).toLocaleString() }}</p>
            </div>
          </div>

          <button @click="handlePlaceOrder"
            class="w-full mt-10 bg-indigo-600 text-white py-5 rounded-3xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center justify-center gap-3">
            Selesaikan Pesanan <ArrowRightIcon class="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import {
  TruckIcon, MapPinIcon, CreditCardIcon, HandCoinsIcon,
  ShieldCheckIcon, LockIcon, ArrowRightIcon, TicketIcon
} from "lucide-vue-next";

const cartStore = useCartStore();
const { cartItems, totalPrice } = storeToRefs(cartStore);
const router = useRouter();

const selectedShipping = ref("jne");
const selectedPayment = ref("midtrans");

const form = ref({
  name: '',
  phone: '',
  address: '',
  city: '',
  postalCode: ''
});

const shippingOptions = [
  { id: 'jne', name: 'JNE Reguler', desc: 'Estimasi 2-3 hari kerja', price: 12000 },
  { id: 'gosend', name: 'GoSend Instant', desc: 'Hanya area Bali', price: 35000 },
  { id: 'pickup', name: 'Ambil di Toko', desc: 'Jl. Raya Ubud No. 88', price: 0 }
];

const shippingCost = computed(() => {
  const selected = shippingOptions.find(o => o.id === selectedShipping.value);
  return selected ? selected.price : 0;
});

const handlePlaceOrder = () => {
  if (!form.value.name || !form.value.address) {
    alert("Harap lengkapi detail pengiriman!");
    return;
  }
  alert("Pesanan berhasil dikonfirmasi 🎉");
  cartStore.clearCart();
  router.push("/home");
};
</script>

<style scoped>
/* Hanya tambahan smoothing, utilitas Tailwinds diletakkan di template */
main {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
