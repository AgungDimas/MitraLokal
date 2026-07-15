<div align="center">
  <img src="https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D" alt="Vue.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express.js" />
  <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  
  <h1>🌟 MitraLokal</h1>
  <p><strong>Sistem Informasi Katalog Produk UMKM Lokal Bali Berbasis E-Commerce</strong></p>
</div>

---

## 📖 Tentang Proyek
**MitraLokal** adalah sebuah platform e-commerce dan katalog digital yang dirancang khusus untuk menjembatani kesenjangan digital yang dialami oleh pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di Bali. 

Dikembangkan menggunakan metode *Project Based Learning (PBL)*, sistem ini memfasilitasi pelaku UMKM untuk mempromosikan produk lokal (seperti kerajinan, kuliner, dan pakaian) kepada masyarakat luas, sekaligus memudahkan konsumen untuk menemukan, membandingkan, dan membeli produk asli Bali secara terstruktur dan profesional.

## 📸 Antarmuka Pengguna (UI/UX)

Berikut adalah sekilas tampilan platform MitraLokal:

| Beranda & Katalog Produk | Halaman Keranjang (Cart) |
| :---: | :---: |
| <img src="./docs/images/home.png" width="100%" alt="Beranda"> | <img src="./docs/images/cart.png" width="100%" alt="Cart"> |

| Sistem Checkout | Profil Pengguna |
| :---: | :---: |
| <img src="./docs/images/checkout.png" width="100%" alt="Checkout"> | <img src="./docs/images/profile.png" width="100%" alt="Profile"> |

| Halaman Autentikasi (Login) | Halaman Autentikasi (Register) |
| :---: | :---: |
| <img src="./docs/images/login.png" width="100%" alt="Login"> | <img src="./docs/images/register.png" width="100%" alt="Register"> |

| Dashboard Admin & UMKM | Halaman Kontak |
| :---: | :---: |
| <img src="./docs/images/admin-dashboard.png" width="100%" alt="Dashboard Admin"> | <img src="./docs/images/contact.png" width="100%" alt="Contact"> |


## ✨ Fitur Utama
* 🛍️ **Katalog Produk Digital:** Menampilkan produk UMKM dengan detail visual, harga, deskripsi, dan kategori (Kuliner, Kerajinan, dll).
* 🛒 **Manajemen Keranjang & Checkout:** Kemudahan bagi konsumen untuk menyimpan produk di *wishlist/cart* dan melakukan transaksi.
* 📊 **Dashboard Interaktif:** Ruang khusus bagi Admin/Pelaku UMKM untuk mengelola data produk, memantau penjualan, dan manajemen pesanan.
* 🔐 **Autentikasi & Keamanan:** Sistem login dan register yang aman untuk User dan Mitra UMKM.
* 🔍 **Filter & Pencarian Lanjutan:** Mempermudah konsumen mencari produk berdasarkan kategori maupun rentang harga.
* 📱 **Desain Responsif:** Dibangun dengan antarmuka yang bersih dan modern menggunakan Tailwind CSS.

## 🛠️ Teknologi yang Digunakan
Proyek ini dibangun dengan memisahkan *Frontend* dan *Backend* melalui komunikasi RESTful API.

* **Frontend:** Vue.js, HTML5, JavaScript
* **Styling:** Tailwind CSS
* **Backend:** Express.js (Node.js)
* **Database:** MySQL / SQLite
* **Metodologi Pengembangan:** Waterfall (Analisis, Desain, Implementasi, Pengujian)

## 👥 Tim Pengembang
Proyek ini dikembangkan oleh mahasiswa Program Studi Sarjana Terapan Teknologi Rekayasa Perangkat Lunak, **Politeknik Negeri Bali**:

| Nama | NIM |
| :--- | :--- |
| **Putu Dea Maharani** | 2315354014 |
| **I Gusti Agung Dimas Pradnyana** | 2315354022 |
| **Ni Luh Gede Vidyani Pramanda S.** | 2315354023 |
| **Ni Luh Gede Suciasih Ratna D.** | 2315354026 |

## 🚀 Cara Menjalankan Proyek (Local Development)

### 1. Prasyarat
Pastikan Anda telah menginstal:
* [Node.js](https://nodejs.org/) (versi terbaru)
* XAMPP / MySQL Server

### 2. Instalasi Backend
```bash
# Clone repository ini
git clone https://github.com/username-anda/mitralokal.git

# Masuk ke direktori backend (sesuaikan nama foldernya)
cd mitralokal/backend

# Instal dependensi
npm install

# Konfigurasi database di file .env (sesuaikan dengan kredensial Anda)
# Jalankan server
npm run dev
