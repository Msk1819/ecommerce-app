const express = require('express');
const Razorpay = require('razorpay');
const { authMiddleware } = require('../middleware');

const router = express.Router();

const razorpay = new Razorpay({
  key_id: 'rzp_test_1DP5mmOlF5G5ag',
  key_secret: 'w2uGRveFPZDOjJwwI1d8aFLK'
});

router.post('/create-order', authMiddleware, async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `order_${Date.now()}`
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/verify-payment', authMiddleware, async (req, res) => {
  try {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
    const crypto = require('crypto');
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', 'w2uGRveFPZDOjJwwI1d8aFLK')
      .update(body.toString())
      .digest('hex');
    if (expectedSignature === razorpay_signature) {
      res.json({ success: true });
    } else {
      res.status(400).json({ error: 'Invalid signature' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
