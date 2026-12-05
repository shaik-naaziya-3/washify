const express = require('express');
const db = require('../db/pool');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    if (db.isPgAvailable()) {
      const pool = db.getPool();
      const params = [];
      let sql = 'SELECT * FROM services';
      if (category && category !== 'All') {
        params.push(category);
        sql += ' WHERE category = $1';
      }
      sql += ' ORDER BY sort_order ASC, id ASC';
      const { rows } = await pool.query(sql, params);
      return res.json({ services: rows, source: 'postgresql' });
    }

    let list = db.fallback.services;
    if (category && category !== 'All') {
      list = list.filter((s) => s.category === category);
    }
    return res.json({ services: list, source: 'memory' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
