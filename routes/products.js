const express = require('express');
const pool = require('../db');

const router = express.Router();

router.get('/categories', async (req, res) => {
  try {
    const [categories] = await pool.query('SELECT DISTINCT category FROM products');
    res.json(categories.map(c => c.category));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [product] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!product.length) return res.status(404).json({ error: 'Product not found' });
    res.json(product[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { category, sort } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== '') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (sort === 'price_low') query += ' ORDER BY price ASC';
    else if (sort === 'price_high') query += ' ORDER BY price DESC';
    else query += ' ORDER BY created_at DESC';

    const [products] = await pool.query(query, params);
    res.json(products);
  } catch (err) {
    console.error('Products error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
