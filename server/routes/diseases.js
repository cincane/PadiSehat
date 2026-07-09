const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken, isAdmin } = require('../middleware/auth');

// @route   GET /api/diseases
// @desc    Get all diseases
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT d.*, GROUP_CONCAT(s.name SEPARATOR '||') as symptom_names
      FROM diseases d
      LEFT JOIN rules r ON d.id = r.disease_id
      LEFT JOIN symptoms s ON r.symptom_id = s.id
      GROUP BY d.id
      ORDER BY d.code ASC
    `);
    
    // Parse JSON columns back to objects/arrays
    const formatted = rows.map(row => ({
      ...row,
      latinName: row.latin_name,
      symptoms: row.symptom_names ? row.symptom_names.split('||') : [],
      causes: row.causes ? JSON.parse(row.causes) : [],
      treatments: row.treatments ? JSON.parse(row.treatments) : [],
      prevention: row.prevention ? JSON.parse(row.prevention) : []
    }));

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data penyakit.' });
  }
});

// @route   POST /api/diseases
// @desc    Create a new disease
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { code, name, latin_name, description, causes, treatments, prevention, severity } = req.body;

  if (!code || !name) {
    return res.status(400).json({ message: 'Kode dan nama penyakit wajib diisi.' });
  }

  try {
    const [existing] = await pool.query('SELECT * FROM diseases WHERE code = ?', [code]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Kode penyakit sudah terdaftar.' });
    }

    const causesStr = Array.isArray(causes) ? JSON.stringify(causes) : JSON.stringify([]);
    const treatmentsStr = Array.isArray(treatments) ? JSON.stringify(treatments) : JSON.stringify([]);
    const preventionStr = Array.isArray(prevention) ? JSON.stringify(prevention) : JSON.stringify([]);

    const [result] = await pool.query(
      'INSERT INTO diseases (code, name, latin_name, description, causes, treatments, prevention, severity) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [code, name, latin_name || null, description || null, causesStr, treatmentsStr, preventionStr, severity || 'medium']
    );

    res.status(201).json({
      message: 'Penyakit berhasil ditambahkan.',
      id: result.insertId,
      code,
      name,
      latin_name,
      description,
      causes: Array.isArray(causes) ? causes : [],
      treatments: Array.isArray(treatments) ? treatments : [],
      prevention: Array.isArray(prevention) ? prevention : [],
      severity: severity || 'medium'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menambahkan penyakit.' });
  }
});

// @route   PUT /api/diseases/:id
// @desc    Update a disease
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { code, name, latin_name, description, causes, treatments, prevention, severity } = req.body;

  if (!code || !name) {
    return res.status(400).json({ message: 'Kode dan nama penyakit wajib diisi.' });
  }

  try {
    // Check if disease exists
    const [existing] = await pool.query('SELECT * FROM diseases WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Penyakit tidak ditemukan.' });
    }

    // Check code unique (if changed)
    if (existing[0].code !== code) {
      const [codeCheck] = await pool.query('SELECT * FROM diseases WHERE code = ?', [code]);
      if (codeCheck.length > 0) {
        return res.status(400).json({ message: 'Kode penyakit sudah digunakan oleh penyakit lain.' });
      }
    }

    const causesStr = Array.isArray(causes) ? JSON.stringify(causes) : JSON.stringify([]);
    const treatmentsStr = Array.isArray(treatments) ? JSON.stringify(treatments) : JSON.stringify([]);
    const preventionStr = Array.isArray(prevention) ? JSON.stringify(prevention) : JSON.stringify([]);

    await pool.query(
      'UPDATE diseases SET code = ?, name = ?, latin_name = ?, description = ?, causes = ?, treatments = ?, prevention = ?, severity = ? WHERE id = ?',
      [code, name, latin_name || null, description || null, causesStr, treatmentsStr, preventionStr, severity || 'medium', id]
    );

    res.json({
      message: 'Penyakit berhasil diperbarui.',
      disease: {
        id,
        code,
        name,
        latin_name,
        description,
        causes: Array.isArray(causes) ? causes : [],
        treatments: Array.isArray(treatments) ? treatments : [],
        prevention: Array.isArray(prevention) ? prevention : [],
        severity: severity || 'medium'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat memperbarui penyakit.' });
  }
});

// @route   DELETE /api/diseases/:id
// @desc    Delete a disease
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const [existing] = await pool.query('SELECT * FROM diseases WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Penyakit tidak ditemukan.' });
    }

    await pool.query('DELETE FROM diseases WHERE id = ?', [id]);
    res.json({ message: 'Penyakit berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menghapus penyakit.' });
  }
});

module.exports = router;
