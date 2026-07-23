const db = require('../config/db');
const { OAuth2Client } = require('google-auth-library');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// =================== GOOGLE LOGIN ===================
const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ message: 'Credential kosong' });

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { email, name, picture } = ticket.getPayload();
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    let user;

    if (users.length === 0) {
      // User baru: Masukkan ke database
      const [result] = await db.query(
        'INSERT INTO users (nama, email, role, provider, foto_profil) VALUES (?, ?, ?, ?, ?)',
        [name, email, 'user', 'google', picture]
      );
      user = { user_id: result.insertId, nama: name, email, role: 'user', foto_profil: picture };
    } else {
      // User lama: Ambil dari database
      user = users[0];
      
      // Jika user lama login pakai google, update foto profilnya jika belum ada
      if (!user.foto_profil && picture) {
          await db.query('UPDATE users SET foto_profil = ?, provider = "google" WHERE email = ?', [picture, email]);
          user.foto_profil = picture;
      }
    }

    const token = jwt.sign({ id: user.user_id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // PERBAIKAN: Pastikan mengirim avatar agar dibaca oleh Vue
    res.json({
      success: true,
      token,
      user: {
        id: user.user_id,
        username: user.nama,
        email: user.email,
        role: user.role,
        avatar: user.foto_profil // <--- Ini kunci utamanya!
      }
    });
  } catch (error) {
    console.error('Google Login Error:', error);
    res.status(401).json({ message: 'Google login gagal' });
  }
};

// =================== REGISTER ===================
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body; 
    if (!username || !email || !password) return res.status(400).json({ message: 'Field tidak lengkap' });

    const [existing] = await db.query('SELECT email FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email sudah terdaftar' });

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, "user")',
      [username, email, hashedPassword]
    );

    res.status(201).json({ message: 'Registrasi berhasil' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================== LOGIN MANUAL ===================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (users.length === 0) return res.status(404).json({ message: 'User tidak ditemukan' });

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Password salah' });

    const token = jwt.sign({ id: user.user_id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // PERBAIKAN: Kirim juga foto_profil sebagai avatar
    res.json({
      success: true,
      token,
      user: {
        id: user.user_id,
        username: user.nama,
        email: user.email,
        role: user.role,
        avatar: user.foto_profil // <--- Kirim foto profil jika ada
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, googleLogin };