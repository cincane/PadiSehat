const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken, isAdmin } = require('../middleware/auth');

// @route   GET /api/symptoms
// @desc    Get all symptoms
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM symptoms ORDER BY code ASC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data gejala.' });
  }
});

// @route   POST /api/symptoms
// @desc    Create a new symptom
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { code, name, description, category } = req.body;

  if (!code || !name) {
    return res.status(400).json({ message: 'Kode dan nama gejala wajib diisi.' });
  }

  try {
    const [existing] = await pool.query('SELECT * FROM symptoms WHERE code = ?', [code]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Kode gejala sudah terdaftar.' });
    }

    const [result] = await pool.query(
      'INSERT INTO symptoms (code, name, description, category) VALUES (?, ?, ?, ?)',
      [code, name, description || null, category || 'visual']
    );

    res.status(201).json({
      message: 'Gejala berhasil ditambahkan.',
      symptom: {
        id: result.insertId,
        code,
        name,
        description,
        category: category || 'visual'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menambahkan gejala.' });
  }
});

// @route   PUT /api/symptoms/:id
// @desc    Update a symptom
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { code, name, description, category } = req.body;

  if (!code || !name) {
    return res.status(400).json({ message: 'Kode dan nama gejala wajib diisi.' });
  }

  try {
    // Check if exists
    const [existing] = await pool.query('SELECT * FROM symptoms WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Gejala tidak ditemukan.' });
    }

    // Check code unique if changed
    if (existing[0].code !== code) {
      const [codeCheck] = await pool.query('SELECT * FROM symptoms WHERE code = ?', [code]);
      if (codeCheck.length > 0) {
        return res.status(400).json({ message: 'Kode gejala sudah digunakan oleh gejala lain.' });
      }
    }

    await pool.query(
      'UPDATE symptoms SET code = ?, name = ?, description = ?, category = ? WHERE id = ?',
      [code, name, description || null, category || 'visual', id]
    );

    res.json({
      message: 'Gejala berhasil diperbarui.',
      symptom: {
        id,
        code,
        name,
        description,
        category
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat memperbarui gejala.' });
  }
});

// @route   DELETE /api/symptoms/:id
// @desc    Delete a symptom
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const [existing] = await pool.query('SELECT * FROM symptoms WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Gejala tidak ditemukan.' });
    }

    await pool.query('DELETE FROM symptoms WHERE id = ?', [id]);
    res.json({ message: 'Gejala berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menghapus gejala.' });
  }
});

module.exports = router;
