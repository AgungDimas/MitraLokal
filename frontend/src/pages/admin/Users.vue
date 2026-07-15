<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black text-[#003366]">Manajemen User</h1>
    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead class="bg-[#003366] text-white text-[10px] uppercase tracking-widest">
          <tr>
            <th class="px-8 py-5">Profil</th>
            <th class="px-8 py-5">Email</th>
            <th class="px-8 py-5 text-center">Role</th>
            <th class="px-8 py-5 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody class="text-sm divide-y divide-slate-50">
          <tr v-for="user in auth.allUsers" :key="user.id" class="hover:bg-slate-50">
            <td class="px-8 py-4 flex items-center gap-4 font-bold text-slate-800">
              <img :src="user.avatar || 'https://i.pravatar.cc/100'" class="w-10 h-10 rounded-2xl object-cover" />
              {{ user.username }}
            </td>
            <td class="px-8 py-4 text-slate-500">{{ user.email }}</td>
            <td class="px-8 py-4 text-center">
              <span :class="['px-4 py-1 rounded-full text-[10px] font-black uppercase', user.role === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800']">
                {{ user.role }}
              </span>
            </td>
            <td class="px-8 py-4 text-center">
              <button class="text-indigo-600 font-bold mr-4">👁</button>
              <button class="text-red-500 font-bold">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/authStore';
const auth = useAuthStore();
onMounted(() => auth.fetchAllUsers());
</script>
