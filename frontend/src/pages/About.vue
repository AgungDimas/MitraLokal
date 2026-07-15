<template>
  <div class="pt-28 pb-16 bg-white">

    <!-- OUR STORY -->
    <section
      class="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center mb-20"
    >
      <div
        class="order-2 md:order-1"
        data-aos="fade-right"
      >
        <h1 class="text-5xl font-extrabold text-gray-900 mb-6">
          Our <span class="text-indigo-900">Story</span>
        </h1>
        <p class="text-gray-600 mb-4 leading-relaxed">
          Diluncurkan pada 2025, <b>MitraLokal</b> adalah platform
          <b>E-Commerce</b> premium yang beroperasi di kawasan Asia Tenggara.
          Kami berkomitmen untuk mendukung UMKM dan produk lokal Bali agar dapat
          bersaing di pasar global.
        </p>
        <p class="text-gray-600 leading-relaxed">
          MitraLokal menawarkan lebih dari 1 juta produk dan terus berkembang
          untuk menjadi platform terdepan dalam pemberdayaan ekonomi lokal.
        </p>
      </div>

      <div
        class="order-1 md:order-2"
        data-aos="fade-left"
      >
        <img
          src="/src/asset/images/ian-schneider-TamMbr4okv4-unsplash.jpg"
          class="w-full rounded-xl shadow-xl"
          alt="Our Story"
        />
      </div>
    </section>

    <!-- STATISTIC -->
    <section class="max-w-7xl mx-auto px-4 mb-20">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">

        <div
          class="border rounded-lg p-6 text-center shadow-md"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <p class="text-3xl font-bold">10.5K</p>
          <p class="text-sm text-gray-500">UMKM Aktif</p>
        </div>

        <div
          class="bg-indigo-900 text-white rounded-lg p-6 text-center shadow-lg scale-105"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <p class="text-3xl font-bold">33M</p>
          <p class="text-sm">Volume Penjualan</p>
        </div>

        <div
          class="border rounded-lg p-6 text-center shadow-md"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <p class="text-3xl font-bold">45.5K</p>
          <p class="text-sm text-gray-500">Pelanggan Aktif</p>
        </div>

        <div
          class="border rounded-lg p-6 text-center shadow-md"
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          <p class="text-3xl font-bold">25K</p>
          <p class="text-sm text-gray-500">Transaksi Tahunan</p>
        </div>

      </div>
    </section>

    <!-- TEAM -->
    <section class="max-w-7xl mx-auto px-4 mb-20">
      <h2
        class="text-4xl font-extrabold text-center mb-12"
        data-aos="fade-up"
      >
        Tim <span class="text-indigo-900">Inti</span> Kami
      </h2>

      <div class="grid md:grid-cols-4 gap-8">
        <div
          v-for="(member, index) in teamMembers"
          :key="member.name"
          class="text-center"
          data-aos="fade-up"
          :data-aos-delay="index * 150"
        >
          <img
            :src="member.image"
            class="w-full h-80 object-cover rounded-lg mb-4 shadow-lg"
          />
          <h3 class="text-xl font-bold">{{ member.name }}</h3>
          <p class="text-sm font-medium text-gray-600">{{ member.role }}</p>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="max-w-7xl mx-auto px-4">
      <div
        class="grid md:grid-cols-3 gap-8 text-center border-t border-b py-12"
      >
        <div data-aos="fade-up">
          <h3 class="font-bold">FREE DELIVERY</h3>
          <p class="text-sm text-gray-500">Gratis ongkir tertentu</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="150">
          <h3 class="font-bold">24/7 SUPPORT</h3>
          <p class="text-sm text-gray-500">Customer service aktif</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <h3 class="font-bold">MONEY BACK</h3>
          <p class="text-sm text-gray-500">Garansi 30 hari</p>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const teamMembers = ref([
  {
    name: 'GungDimas',
    role: 'Founder & Chairman',
    image: '/src/asset/images/tim/kaysha-OJvh3njqTTQ-unsplash.jpg',
  },
  {
    name: 'Dea Maharani',
    role: 'Managing Director',
    image: '/src/asset/images/tim/raamin-ka-uR51HXLO7G0-unsplash.jpg',
  },
  {
    name: 'Ratna Dewi',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
  },
  {
    name: 'Vidyani',
    role: 'Visual Designer',
    image: '/src/asset/images/tim/joshua-rondeau-ZnHRNtwXg6Q-unsplash.jpg',
  },
])
</script>
