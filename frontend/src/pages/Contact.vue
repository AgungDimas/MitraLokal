<template>
  <main class="bg-[#FDFDFD] min-h-screen pt-28 pb-20 font-sans">
    <div class="max-w-7xl mx-auto px-4">

      <!-- ================= BREADCRUMBS & HEADER ================= -->
      <div class="text-center mb-20">
        <h1 class="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
          Mari Membangun <br/> <span class="text-indigo-600">Koneksi Lokal.</span>
        </h1>
        <p class="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
          Punya pertanyaan tentang produk, kemitraan UMKM, atau hanya ingin menyapa?
          Tim kami di Bali siap membantu Anda.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

        <!-- ================= LEFT SIDE: CONTACT INFO ================= -->
        <div class="lg:col-span-5 space-y-12">
          <div v-for="(info, index) in contactInfos" :key="index" class="group flex gap-6">
            <div class="w-16 h-16 shrink-0 bg-white border border-slate-100 shadow-xl shadow-slate-100 rounded-[1.5rem] flex items-center justify-center text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 group-hover:-rotate-12">
              <component :is="info.icon" class="w-7 h-7" />
            </div>
            <div>
              <h3 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{{ info.label }}</h3>
              <p class="text-xl font-bold text-slate-800 mb-1">{{ info.value }}</p>
              <p class="text-sm text-slate-500 leading-relaxed">{{ info.desc }}</p>
            </div>
          </div>

          <!-- Decorative Balinese Elements (Kunjungan Kantor) -->
          <div class="p-8 bg-indigo-900 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-indigo-200 group/card">
            <div class="relative z-10">
              <h4 class="text-2xl font-black mb-4 tracking-tight">Kunjungan Kantor</h4>
              <p class="text-indigo-100/70 text-sm leading-relaxed mb-8 font-medium">
                Jl. Raya Ubud No.88, Gianyar, <br/> Bali - Indonesia 80571
              </p>

              <!-- LINK GOOGLE MAPS AKTIF -->
              <a
                href="https://maps.app.goo.gl/6rXTkLDaMNjGB4SW8"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-3 text-amber-400 font-black text-xs uppercase tracking-[0.2em] hover:text-amber-300 transition-all group/btn"
              >
                <span>Lihat di Google Maps</span>
                <span class="text-xl transition-transform group-hover/btn:translate-x-2">→</span>
              </a>
            </div>

            <!-- Ornamen Dekoratif (Efek Cahaya) -->
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl transition-opacity group-hover/card:opacity-20"></div>
          </div>
        </div>

        <!-- ================= RIGHT SIDE: CONTACT FORM (MODIFIED CLASSES) ================= -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-50">
            <h3 class="text-2xl font-black text-slate-900 mb-8">Kirim Pesan</h3>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Nama -->
                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nama Lengkap</label>
                  <input v-model="form.name" type="text" placeholder="John Doe"
                    class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium text-slate-700 shadow-sm" required />
                </div>
                <!-- Email -->
                <div class="space-y-2">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Alamat Email</label>
                  <input v-model="form.email" type="email" placeholder="john@example.com"
                    class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium text-slate-700 shadow-sm" required />
                </div>
              </div>

              <!-- Subjek -->
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Subjek</label>
                <select v-model="form.subject"
                  class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium text-slate-700 shadow-sm appearance-none">
                  <option value="General Inquiry">Tanya Umum</option>
                  <option value="Partnership">Kemitraan UMKM</option>
                  <option value="Order Support">Bantuan Pesanan</option>
                </select>
              </div>

              <!-- Pesan -->
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Pesan Anda</label>
                <textarea v-model="form.message" rows="5" placeholder="Tuliskan pesan Anda di sini..."
                  class="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium text-slate-700 shadow-sm resize-none" required></textarea>
              </div>

              <!-- Tombol Kirim -->
              <button type="submit" :disabled="isSubmitting"
                class="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-50">
                <span v-if="!isSubmitting">Kirim Pesan Sekarang</span>
                <span v-else>Mengirim...</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { Mail, Phone, MessageSquare } from 'lucide-vue-next';

const isSubmitting = ref(false);
const submitted = ref(false);

const form = ref({
  name: '',
  email: '',
  subject: 'General Inquiry',
  message: ''
});

const contactInfos = [
  { label: 'Email Support', value: 'hello@mitralokal.id', desc: 'Kami membalas dalam waktu 24 jam.', icon: Mail },
  { label: 'WhatsApp Business', value: '+62 813 3986 6127', desc: 'Tersedia Senin-Jumat, 09:00 - 17:00 WITA.', icon: Phone },
  { label: 'Live Chat', value: 'Chat di Website', desc: 'Respon instan untuk bantuan teknis.', icon: MessageSquare },
];

const handleSubmit = async () => {
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
    submitted.value = true;
    form.value = { name: '', email: '', subject: 'General Inquiry', message: '' };
    setTimeout(() => { submitted.value = false; }, 5000);
  }, 2000);
};
</script>

<style scoped>
/* Hapus @apply dan ganti dengan transisi standar jika diperlukan */
.fade-enter-active, .fade-leave-active { transition: opacity 0.5s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
