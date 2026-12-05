const express = require('express');
const db = require('../db/pool');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    if (db.isPgAvailable()) {
      const pool = db.getPool();
      const { rows } = await pool.query('SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC');
      return res.json({ testimonials: rows, source: 'postgresql' });
    }
    return res.json({ testimonials: db.fallback.testimonials, source: 'memory' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
