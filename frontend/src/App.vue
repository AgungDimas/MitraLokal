<script setup>
// Baris di bawah ini WAJIB ada untuk menghilangkan strip merah pada onMounted
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

const auth = useAuthStore();

onMounted(async () => {
  // Kita tambahkan pengaman try-catch agar tidak crash jika backend mati
  try {
    await auth.loadUser();
  } catch (error) {
    console.error("Gagal load user:", error);
  }
});
</script>

<template>
  <RouterView />
</template>
