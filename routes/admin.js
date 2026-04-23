const express = require('express');
const pool = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (email !== 'admin@avc.com' || password !== 'admin123') {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { id: 1, email: 'admin@avc.com', role: 'admin' },
      'secret_key',
      { expiresIn: '7d' }
    );
    res.json({ token, user: { id: 1, email: 'admin@avc.com', role: 'admin' } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/products', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;
    const [result] = await pool.query(
      'INSERT INTO products (name, description, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, category, image, stock]
    );
    res.json({ message: 'Added', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;
    await pool.query(
      'UPDATE products SET name = ?, description = ?, price = ?, category = ?, image = ?, stock = ? WHERE id = ?',
      [name, description, price, category, image, stock, req.params.id]
    );
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/orders', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.query(
      `SELECT o.*, u.name, u.email FROM orders o
       JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/orders/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { order_status } = req.body;
    await pool.query('UPDATE orders SET order_status = ? WHERE id = ?', [order_status, req.params.id]);
    res.json({ message: 'Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/dashboard', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [totalOrders] = await pool.query('SELECT COUNT(*) as count FROM orders');
    const [totalRevenue] = await pool.query('SELECT SUM(total_price) as total FROM orders WHERE payment_status = "completed"');
    const [totalProducts] = await pool.query('SELECT COUNT(*) as count FROM products');
    const [totalUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE role = "user"');

    res.json({
      totalOrders: totalOrders[0].count,
      totalRevenue: totalRevenue[0].total || 0,
      totalProducts: totalProducts[0].count,
      totalUsers: totalUsers[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
