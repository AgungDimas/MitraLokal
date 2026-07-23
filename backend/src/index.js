require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Import Routes
const productRoutes = require('./routes/productRoutes');
const mainRouter = require('./routes/index');

// 1. Route Produk
app.use('/api', productRoutes);

// 2. Route Auth (Login, Register)
app.use('/api', mainRouter);

// 3. Endpoint Manajemen User (Tampil di Dashboard Admin)
app.get('/api/users', async (req, res) => {
    try {
        // PERBAIKAN: Disesuaikan dengan kolom DB Anda (user_id, nama, foto_profil)
        // Kita pakai "AS" agar frontend Vue tetap mengenali sebagai id, username, dan avatar
        const [rows] = await db.query('SELECT user_id AS id, nama AS username, email, foto_profil AS avatar, role FROM users ORDER BY user_id DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Endpoint Google Auth (DIPERBARUI: Simpan ke Database)
app.post('/api/auth/google', async (req, res) => {
  const { token } = req.body;

  try {
    // A. Ambil data profil dari server Google
    const googleRes = await axios.get(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${token}`);
    const userData = googleRes.data;

    const email = userData.email;
    const username = userData.name;
    const avatar = userData.picture;

    // B. CEK: Apakah user ini sudah ada di database kita?
    const [existingUser] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    let finalUser;

    if (existingUser.length > 0) {
      // Jika user SUDAH ADA, gunakan data dari database
      finalUser = existingUser[0];
      console.log(`User Google Login: ${finalUser.nama}`);
    } else {
      // PERBAIKAN: Kolom diubah menjadi nama, foto_profil
      const [insertResult] = await db.query(
        'INSERT INTO users (nama, email, foto_profil, role, password) VALUES (?, ?, ?, ?, ?)',
        [username, email, avatar, 'user', 'google_auth']
      );
      
      // PERBAIKAN: id diubah menjadi user_id
      const [newUser] = await db.query('SELECT * FROM users WHERE user_id = ?', [insertResult.insertId]);
      finalUser = newUser[0];
      console.log(`User Google Baru Terdaftar: ${username}`);
    }

    // C. Kirim respon sukses ke Frontend
    res.json({
      success: true,
      token: "jwt-generate-anda-disini", // Anda bisa ganti dengan JWT asli nanti
      user: {
        id: finalUser.user_id, // Map kembali ke id untuk frontend
        username: finalUser.nama, // Map kembali ke username
        email: finalUser.email,
        avatar: finalUser.foto_profil, // Map kembali ke avatar
        role: finalUser.role
      }
    });

  } catch (error) {
    console.error("Google Auth Error:", error.message);
    res.status(401).json({ message: "Invalid Google Token" });
  }
});

// Gunakan PORT dari .env jika ada, kalau tidak pakai 3000
const PORT = process.env.PORT || 3000; 
app.listen(PORT, () => {
    console.log(`Server MitraLokal jalan di http://localhost:${PORT}`);
});