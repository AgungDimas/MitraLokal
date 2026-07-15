<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header Page -->
    <div class="flex justify-between items-center">
      <div>
        <h3 class="text-2xl font-black text-[#003366]">Daftar Produk UMKM</h3>
        <p class="text-sm text-slate-400">Kelola stok dan informasi produk MitraLokal.</p>
      </div>
      <button
        @click="toggleForm"
        :class="[
          'px-6 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 shadow-lg',
          showForm ? 'bg-slate-100 text-slate-500' : 'bg-[#003366] text-white shadow-blue-100'
        ]"
      >
        {{ showForm ? 'Batal' : '+ Tambah Produk' }}
      </button>
    </div>

    <!-- FORM (Digunakan untuk TAMBAH & EDIT) -->
    <div v-if="showForm" class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm animate-fade-in">
      <h4 class="text-xs font-black text-indigo-600 uppercase tracking-[0.2em] mb-6">
        {{ isEditing ? 'Mode Edit Produk' : 'Buat Produk Baru' }}
      </h4>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-1">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">Nama Produk</label>
          <input v-model="form.name" type="text" class="custom-input" placeholder="Contoh: Topeng Barong" />
        </div>

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">Harga (Angka)</label>
          <input v-model="form.price" type="text" class="custom-input" placeholder="Contoh: 12000" />
        </div>

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">Stok Barang</label>
          <input v-model="form.stock" type="number" class="custom-input" />
        </div>

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">Kategori</label>
          <input v-model="form.category" type="text" class="custom-input" placeholder="Kuliner / Seni" />
        </div>

        <div class="space-y-1 md:col-span-2">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">URL Gambar</label>
          <input v-model="form.image_url" type="text" class="custom-input" placeholder="https://..." />
        </div>

        <div class="space-y-1 md:col-span-2">
          <label class="text-[10px] font-bold text-slate-400 uppercase ml-1">Deskripsi Lengkap</label>
          <textarea v-model="form.description" rows="3" class="custom-input resize-none" placeholder="Ceritakan keunggulan produk ini..."></textarea>
        </div>

        <button
          @click="handleSave"
          class="md:col-span-2 py-4 bg-[#003366] text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-blue-900 transition-all active:scale-[0.98] shadow-xl shadow-blue-50"
        >
          {{ isEditing ? 'Perbarui Data Produk' : 'Simpan ke Database' }}
        </button>
      </div>
    </div>

    <!-- TABEL PRODUK -->
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-slate-50/50 text-[10px] uppercase tracking-widest text-slate-400 font-black">
            <tr>
              <th class="px-6 py-5">Info Produk</th>
              <th class="px-6 py-5">Kategori</th>
              <th class="px-6 py-5 text-center">Stok</th>
              <th class="px-6 py-5 text-right">Harga</th>
              <th class="px-6 py-5 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody class="text-sm text-gray-600 divide-y divide-slate-50">
            <tr v-for="p in productStore.products" :key="p.id" class="hover:bg-slate-50/50 transition-all">
              <td class="px-6 py-4 flex items-center gap-4">
                <img :src="p.image_url || 'https://placehold.co/40'" class="w-12 h-12 rounded-2xl object-cover bg-slate-100 shadow-sm" />
                <div>
                  <p class="font-bold text-slate-800 leading-tight">{{ p.name }}</p>
                  <p class="text-[10px] text-slate-400 font-medium">ID: #{{ p.id }}</p>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase">{{ p.category }}</span>
              </td>
              <td class="px-6 py-4 text-center font-bold text-slate-700">{{ p.stock }}</td>
              <td class="px-6 py-4 text-right font-black text-[#003366]">
                Rp {{ Number(p.price).toLocaleString('id-ID') }}
              </td>
              <td class="px-6 py-4 text-center">
                <div class="flex justify-center gap-2">
                  <button @click="prepareEdit(p)" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">✏️</button>
                  <button @click="productStore.deleteProduct(p.id)" class="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-all">🗑️</button>
                </div>
              </td>
            </tr>
            <tr v-if="productStore.products.length === 0">
              <td colspan="5" class="px-6 py-20 text-center text-slate-400 italic">Belum ada produk terdaftar.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useProductStore } from '@/stores/productStore';

const productStore = useProductStore();
const showForm = ref(false);
const isEditing = ref(false);
const currentId = ref(null);

const form = ref({ name: '', price: '', description: '', stock: '', category: '', image_url: '' });

onMounted(() => productStore.fetchProducts());

const toggleForm = () => {
  showForm.value = !showForm.value;
  if (!showForm.value) resetForm();
};

const prepareEdit = (p) => {
  isEditing.value = true;
  showForm.value = true;
  currentId.value = p.id;
  form.value = { ...p }; // Masukkan data p ke form
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleSave = async () => {
  if (!form.value.name || !form.value.price) return alert("Nama dan Harga wajib diisi!");

  // Bersihkan titik harga
  const cleanPrice = String(form.value.price).replace(/\./g, '');
  const payload = {
    ...form.value,
    price: parseFloat(cleanPrice),
    stock: parseInt(form.value.stock) || 0
  };

  try {
    if (isEditing.value) {
      await productStore.updateProduct(currentId.value, payload);
      alert("✨ Produk diperbarui!");
    } else {
      await productStore.addProduct(payload);
      alert("✨ Produk berhasil disimpan!");
    }
    resetForm();
    showForm.value = false;
  } catch (err) {
    alert("Terjadi kesalahan pada server.");
  }
};

const resetForm = () => {
  isEditing.value = false;
  currentId.value = null;
  form.value = { name: '', price: '', description: '', stock: '', category: '', image_url: '' };
};
</script>

<style scoped>
.custom-input {
  width: 100%;
  padding: 0.875rem 1.25rem;
  background-color: #f8fafc;
  border: 1px solid #f1f5f9;
  border-radius: 1.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
  outline: none;
  transition: all 0.3s ease;
}
.custom-input:focus {
  background-color: white;
  border-color: #e2e8f0;
  box-shadow: 0 0 0 4px #f1f5f9;
}
.animate-fade-in { animation: fadeIn 0.5s ease-out; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
