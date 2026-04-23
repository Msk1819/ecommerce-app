const express = require('express');
const pool = require('../db');
const { authMiddleware } = require('../middleware');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { total_price } = req.body;
    const [result] = await pool.query(
      'INSERT INTO orders (user_id, total_price) VALUES (?, ?)',
      [req.user.id, total_price]
    );
    res.json({ orderId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id/payment', authMiddleware, async (req, res) => {
  try {
    const { razorpay_payment_id, razorpay_order_id } = req.body;
    await pool.query(
      'UPDATE orders SET payment_status = ?, razorpay_payment_id = ?, razorpay_order_id = ? WHERE id = ? AND user_id = ?',
      ['completed', razorpay_payment_id, razorpay_order_id, req.params.id, req.user.id]
    );
    res.json({ message: 'Order confirmed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
