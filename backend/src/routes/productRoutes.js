const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 1. TAMPILKAN semua produk
router.get('/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM produk ORDER BY produk_id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. DETAIL produk
router.get('/products/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM produk WHERE produk_id = ?', [req.params.id]);
    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ message: "Produk tidak ditemukan" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. TAMBAH produk baru
router.post('/products', async (req, res) => {
  // Frontend mengirim: name, price, description, stock, category, image_url
  const { name, price, description, stock, category, image_url, user_id, mitra_id } = req.body;
  
  try {
    // Kita sesuaikan dengan nama kolom di screenshot database Anda
    // kategori_id, user_id, mitra_id kita set opsional (bisa NULL) jika frontend belum siap
    const query = `
      INSERT INTO produk (nama_produk, harga, deskripsi, stok, foto_produk, user_id, mitra_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    // Mengeksekusi query
    await db.query(query, [
        name, 
        price, 
        description || '', 
        stock || 0, 
        image_url || null,
        user_id || null, // Jika frontend blm kirim user_id, isi NULL
        mitra_id || null // Jika frontend blm kirim mitra_id, isi NULL
    ]);

    res.status(201).json({ success: true, message: "Produk berhasil ditambah" });
  } catch (err) {
    console.error("SQL Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 4. UPDATE produk lama
router.put('/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, price, description, stock, image_url } = req.body;
  try {
    const query = `
      UPDATE produk 
      SET nama_produk = ?, harga = ?, deskripsi = ?, stok = ?, foto_produk = ? 
      WHERE produk_id = ?
    `;
    await db.query(query, [name, price, description, stock, image_url, id]);
    res.json({ success: true, message: "Produk berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. HAPUS produk
router.delete('/products/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM produk WHERE produk_id = ?', [req.params.id]);
    res.json({ success: true, message: "Produk dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;