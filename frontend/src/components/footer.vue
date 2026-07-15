<template>
  <footer class="bg-[#221f2c] text-white py-16 md:py-20 px-4 sm:px-6 lg:px-20">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-5 gap-10">
        <div class="col-span-2 md:col-span-1">
          <h2 class="text-xl font-bold mb-6">MitraLokal</h2>
          <h3 class="text-lg font-semibold mb-4">Berlangganan</h3>
          <p class="text-sm mb-4 opacity-80">
            Dapatkan diskon 10% untuk pesanan pertama Anda
          </p>
          <div class="relative max-w-[200px]">
            <input
              type="email"
              placeholder="Masukkan email Anda"
              class="w-full bg-transparent border border-white/50 text-white text-xs py-2 pl-3 pr-8 rounded-sm placeholder-white/70 focus:ring-0 focus:border-white transition duration-200"
            />
            <button class="absolute right-0 top-0 h-full w-8 flex items-center justify-center text-white/90">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-6">Dukungan</h3>
          <ul class="space-y-2 text-sm opacity-80">
            <li>Jl. Bijoy Sarani No.111, Denpasar, Bali.</li>
            <li>mitralokal@gmail.com</li>
            <li>+62 877-8888-9999</li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-6">Akun Saya</h3>
          <ul class="space-y-2 text-sm">
            <li><router-link to="/account" class="hover:underline opacity-80">Profil Saya</router-link></li>
            <li><router-link to="/login" class="hover:underline opacity-80">Masuk / Daftar</router-link></li>
            <li><router-link to="/cart" class="hover:underline opacity-80">Keranjang</router-link></li>
            <li><router-link to="/wishlist" class="hover:underline opacity-80">Favorit</router-link></li>
            <li><router-link to="/shop" class="hover:underline opacity-80">Toko</router-link></li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-6">Tautan Cepat</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:underline opacity-80">Kebijakan Privasi</a></li>
            <li><a href="#" class="hover:underline opacity-80">Syarat & Ketentuan</a></li>
            <li><a href="#" class="hover:underline opacity-80">FAQ</a></li>
            <li><router-link to="/contact" class="hover:underline opacity-80">Kontak Kami</router-link></li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-6">Unduh Aplikasi</h3>
          <p class="text-xs mb-3 opacity-80">
            Nikmati potongan Rp30.000 untuk pengguna baru aplikasi
          </p>
          <div class="flex flex-col space-y-2">
            <div class="flex items-center space-x-2">
              <img src="/src/asset/images/brand/qr-code.png" alt="Kode QR" class="h-20 w-20" />
              <div class="flex flex-col space-y-1">
                <a href="#"><img src="/src/asset/images/brand/google-play.png" alt="Google Play" class="h-6 w-auto" /></a>
                <a href="#"><img src="/src/asset/images/brand/app-store.webp" alt="App Store" class="h-6 w-auto" /></a>
              </div>
            </div>
          </div>

          <div class="flex space-x-4 mt-6 text-xl">
            <a href="#" class="hover:text-gray-400 transition opacity-80"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="hover:text-gray-400 transition opacity-80"><i class="fab fa-twitter"></i></a>
            <a href="#" class="hover:text-gray-400 transition opacity-80"><i class="fab fa-instagram"></i></a>
            <a href="#" class="hover:text-gray-400 transition opacity-80"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>

      </div>
    </div>

    <div class="border-t border-white/10 mt-16 pt-6">
      <p class="text-center text-sm opacity-50">
        © Hak Cipta MitraLokal 2025. Seluruh hak cipta dilindungi.
      </p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
</style>
