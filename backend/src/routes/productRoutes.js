const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 1. TAMPILKAN semua produk
router.get('/products', async (req, res) => {
  try {
    const query = `
      SELECT 
        produk_id AS id, 
        nama_produk AS name, 
        harga AS price, 
        deskripsi AS description, 
        stok AS stock, 
        kategori_id AS category, 
        foto_produk AS image_url 
      FROM produk 
      ORDER BY produk_id DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    console.error("GET Products Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. DETAIL produk
router.get('/products/:id', async (req, res) => {
  try {
    const query = `
      SELECT 
        produk_id AS id, 
        nama_produk AS name, 
        harga AS price, 
        deskripsi AS description, 
        stok AS stock, 
        kategori_id AS category, 
        foto_produk AS image_url 
      FROM produk 
      WHERE produk_id = ?
    `;
    const [rows] = await db.query(query, [req.params.id]);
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
  const { name, price, description, stock, image_url, user_id, mitra_id } = req.body;
  
  try {
    // Karena tabel produk Anda memakai kategori_id (INT), kita abaikan dulu input text 'Seni' dari frontend
    // dan kita masukkan NULL untuk kategori_id, user_id, dan mitra_id agar tidak error foreign key.
    const query = `
      INSERT INTO produk (nama_produk, harga, deskripsi, stok, foto_produk, kategori_id, user_id, mitra_id) 
      VALUES (?, ?, ?, ?, ?, NULL, NULL, NULL)
    `;
    await db.query(query, [
        name, 
        price, 
        description || '', 
        stock || 0, 
        image_url || null
    ]);
    res.status(201).json({ success: true, message: "Produk berhasil ditambah" });
  } catch (err) {
    console.error("POST Product Error:", err.message);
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
    console.error("PUT Product Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 5. HAPUS produk
router.delete('/products/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM produk WHERE produk_id = ?', [req.params.id]);
    res.json({ success: true, message: "Produk dihapus" });
  } catch (err) {
    console.error("DELETE Product Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;