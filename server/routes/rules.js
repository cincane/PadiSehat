const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken, isAdmin } = require('../middleware/auth');

// @route   GET /api/rules
// @desc    Get all rules
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM rules ORDER BY disease_id ASC, symptom_id ASC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data aturan.' });
  }
});

// @route   POST /api/rules
// @desc    Create a new rule
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { disease_id, symptom_id, cf } = req.body;

  if (disease_id === undefined || symptom_id === undefined || cf === undefined) {
    return res.status(400).json({ message: 'Penyakit, gejala, dan nilai CF wajib diisi.' });
  }

  const cfValue = parseFloat(cf);
  if (isNaN(cfValue) || cfValue < 0 || cfValue > 1) {
    return res.status(400).json({ message: 'Nilai CF harus berkisar antara 0.0 hingga 1.0.' });
  }

  try {
    // Check if disease and symptom exist
    const [diseaseCheck] = await pool.query('SELECT * FROM diseases WHERE id = ?', [disease_id]);
    if (diseaseCheck.length === 0) {
      return res.status(404).json({ message: 'Penyakit tidak ditemukan.' });
    }

    const [symptomCheck] = await pool.query('SELECT * FROM symptoms WHERE id = ?', [symptom_id]);
    if (symptomCheck.length === 0) {
      return res.status(404).json({ message: 'Gejala tidak ditemukan.' });
    }

    // Check if rule already exists
    const [existing] = await pool.query('SELECT * FROM rules WHERE disease_id = ? AND symptom_id = ?', [disease_id, symptom_id]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Aturan untuk kombinasi penyakit dan gejala ini sudah ada.' });
    }

    const [result] = await pool.query(
      'INSERT INTO rules (disease_id, symptom_id, cf) VALUES (?, ?, ?)',
      [disease_id, symptom_id, cfValue]
    );

    res.status(201).json({
      message: 'Aturan berhasil ditambahkan.',
      rule: {
        id: result.insertId,
        disease_id,
        symptom_id,
        cf: cfValue
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menambahkan aturan.' });
  }
});

// @route   PUT /api/rules/:id
// @desc    Update a rule
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { disease_id, symptom_id, cf } = req.body;

  if (disease_id === undefined || symptom_id === undefined || cf === undefined) {
    return res.status(400).json({ message: 'Penyakit, gejala, dan nilai CF wajib diisi.' });
  }

  const cfValue = parseFloat(cf);
  if (isNaN(cfValue) || cfValue < 0 || cfValue > 1) {
    return res.status(400).json({ message: 'Nilai CF harus berkisar antara 0.0 hingga 1.0.' });
  }

  try {
    // Check if exists
    const [existing] = await pool.query('SELECT * FROM rules WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Aturan tidak ditemukan.' });
    }

    // Check if disease and symptom exist
    const [diseaseCheck] = await pool.query('SELECT * FROM diseases WHERE id = ?', [disease_id]);
    if (diseaseCheck.length === 0) {
      return res.status(404).json({ message: 'Penyakit tidak ditemukan.' });
    }

    const [symptomCheck] = await pool.query('SELECT * FROM symptoms WHERE id = ?', [symptom_id]);
    if (symptomCheck.length === 0) {
      return res.status(404).json({ message: 'Gejala tidak ditemukan.' });
    }

    // Check unique constraint if disease_id or symptom_id is changed
    if (existing[0].disease_id !== parseInt(disease_id, 10) || existing[0].symptom_id !== parseInt(symptom_id, 10)) {
      const [existingCheck] = await pool.query('SELECT * FROM rules WHERE disease_id = ? AND symptom_id = ?', [disease_id, symptom_id]);
      if (existingCheck.length > 0) {
        return res.status(400).json({ message: 'Aturan untuk kombinasi penyakit dan gejala ini sudah ada.' });
      }
    }

    await pool.query(
      'UPDATE rules SET disease_id = ?, symptom_id = ?, cf = ? WHERE id = ?',
      [disease_id, symptom_id, cfValue, id]
    );

    res.json({
      message: 'Aturan berhasil diperbarui.',
      rule: {
        id,
        disease_id,
        symptom_id,
        cf: cfValue
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat memperbarui aturan.' });
  }
});

// @route   DELETE /api/rules/:id
// @desc    Delete a rule
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const [existing] = await pool.query('SELECT * FROM rules WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Aturan tidak ditemukan.' });
    }

    await pool.query('DELETE FROM rules WHERE id = ?', [id]);
    res.json({ message: 'Aturan berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menghapus aturan.' });
  }
});

module.exports = router;
