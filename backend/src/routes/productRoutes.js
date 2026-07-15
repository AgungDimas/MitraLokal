const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/products/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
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
  const { name, price, description, stock, category, image_url } = req.body;
  try {
    const query = 'INSERT INTO products (name, price, description, stock, category, image_url) VALUES (?, ?, ?, ?, ?, ?)';
    await db.query(query, [name, price, description || '', stock || 0, category, image_url]);
    res.status(201).json({ success: true, message: "Produk berhasil ditambah" });
  } catch (err) {
    console.error("SQL Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 4. UPDATE produk lama (Fungsi Edit)
router.put('/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, price, description, stock, category, image_url } = req.body;
  try {
    const query = `
      UPDATE products 
      SET name = ?, price = ?, description = ?, stock = ?, category = ?, image_url = ? 
      WHERE id = ?
    `;
    await db.query(query, [name, price, description, stock, category, image_url, id]);
    res.json({ success: true, message: "Produk berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. HAPUS produk
router.delete('/products/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: "Produk dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;