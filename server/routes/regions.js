const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken, isAdmin } = require('../middleware/auth');

// @route   GET /api/regions
// @desc    Get all regions
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM regions ORDER BY name ASC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data kecamatan.' });
  }
});

// @route   POST /api/regions
// @desc    Create a new region
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Nama kecamatan wajib diisi.' });
  }

  try {
    const [existing] = await pool.query('SELECT * FROM regions WHERE name = ?', [name]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Nama kecamatan sudah terdaftar.' });
    }

    const [result] = await pool.query(
      'INSERT INTO regions (name) VALUES (?)',
      [name]
    );

    res.status(201).json({
      message: 'Kecamatan berhasil ditambahkan.',
      id: result.insertId,
      name
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menambahkan kecamatan.' });
  }
});

// @route   PUT /api/regions/:id
// @desc    Update a region
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Nama kecamatan wajib diisi.' });
  }

  try {
    const [existing] = await pool.query('SELECT * FROM regions WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Kecamatan tidak ditemukan.' });
    }

    await pool.query(
      'UPDATE regions SET name = ? WHERE id = ?',
      [name, id]
    );

    res.json({
      message: 'Kecamatan berhasil diperbarui.',
      region: { id, name }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat memperbarui kecamatan.' });
  }
});

// @route   DELETE /api/regions/:id
// @desc    Delete a region
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    const [existing] = await pool.query('SELECT * FROM regions WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Kecamatan tidak ditemukan.' });
    }

    await pool.query('DELETE FROM regions WHERE id = ?', [id]);
    res.json({ message: 'Kecamatan berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat menghapus kecamatan.' });
  }
});

// @route   GET /api/regions/statistics
// @desc    Get disease statistics by region
router.get('/statistics', verifyToken, isAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        r.id as region_id,
        r.name as region_name,
        d.id as disease_id,
        d.code as disease_code,
        d.name as disease_name,
        COUNT(dh.id) as total_cases,
        AVG(dh.certanity) as avg_certainty
      FROM regions r
      LEFT JOIN diagnosis_history dh ON r.id = dh.region_id
      LEFT JOIN diseases d ON dh.disease_id = d.id
      GROUP BY r.id, d.id
      ORDER BY r.name ASC, total_cases DESC
    `);

    // Format the data for chart
    const statistics = {};
    rows.forEach(row => {
      if (!statistics[row.region_name]) {
        statistics[row.region_name] = {
          region_id: row.region_id,
          diseases: []
        };
      }
      if (row.disease_id) {
        statistics[row.region_name].diseases.push({
          disease_id: row.disease_id,
          disease_code: row.disease_code,
          disease_name: row.disease_name,
          total_cases: row.total_cases,
          avg_certainty: parseFloat(row.avg_certainty || 0)
        });
      }
    });

    res.json(statistics);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil statistik.' });
  }
});



module.exports = router;