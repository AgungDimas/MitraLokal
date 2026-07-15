const db = require('../config/db');
const { OAuth2Client } = require('google-auth-library');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// =================== GOOGLE LOGIN ===================
const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ message: 'Credential kosong' });
    }

    // 1️⃣ Verifikasi token Google
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    // 2️⃣ Cek user di database
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    let user;

    if (users.length === 0) {
      // 3️⃣ Insert user baru
      const [result] = await db.query(
        'INSERT INTO users (username, email, role, provider, avatar) VALUES (?, ?, ?, ?, ?)',
        [name, email, 'user', 'google', picture]
      );

      user = {
        id: result.insertId,
        username: name,
        email,
        role: 'user',
      };
    } else {
      user = users[0];
    }

    // 4️⃣ Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user,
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
    if (!username || !email || !password)
      return res.status(400).json({ message: 'Field tidak lengkap' });

    const [existing] = await db.query(
      'SELECT email FROM users WHERE email = ?',
      [email]
    );
    if (existing.length > 0)
      return res.status(400).json({ message: 'Email sudah terdaftar' });

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, "user")',
      [username, email, hashedPassword]
    );

    res.status(201).json({ message: 'Registrasi berhasil' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =================== LOGIN ===================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0)
      return res.status(404).json({ message: 'User tidak ditemukan' });

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Password salah' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
  googleLogin,
};
