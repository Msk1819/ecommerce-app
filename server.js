const express = require('express');
const cors = require('cors');
const { verifyToken } = require('./middleware');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const users = [
  { id: 1, email: 'test@example.com', password: 'test123', name: 'John Doe' }
];

const products = [
  { id: 1, name: "Wireless Headphones Pro", price: 99.99, category: "Electronics", rating: 4.8, reviews: 245, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop" },
  { id: 2, name: "USB-C Cable Pro", price: 24.99, category: "Accessories", rating: 4.6, reviews: 189, image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop" },
  { id: 3, name: "Premium Laptop Bag", price: 79.99, category: "Bags", rating: 4.9, reviews: 312, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop" },
  { id: 4, name: "64GB USB Flash Drive", price: 34.99, category: "Accessories", rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&h=300&fit=crop" },
  { id: 5, name: "Mechanical RGB Keyboard", price: 159.99, category: "Electronics", rating: 4.9, reviews: 428, image: "https://images.unsplash.com/photo-1587829191301-4b3fae77eca6?w=300&h=300&fit=crop" },
  { id: 6, name: "Ergonomic Monitor Stand", price: 49.99, category: "Accessories", rating: 4.5, reviews: 203, image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=300&fit=crop" },
  { id: 7, name: "4K Webcam", price: 129.99, category: "Electronics", rating: 4.8, reviews: 267, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop" },
  { id: 8, name: "Portable SSD 1TB", price: 99.99, category: "Electronics", rating: 4.7, reviews: 198, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&h=300&fit=crop" },
  { id: 9, name: "Phone Stand Metal", price: 19.99, category: "Accessories", rating: 4.4, reviews: 128, image: "https://images.unsplash.com/photo-1559122201-d5ffd07faf10?w=300&h=300&fit=crop" },
  { id: 10, name: "Travel Backpack", price: 69.99, category: "Bags", rating: 4.7, reviews: 234, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop" },
  { id: 11, name: "Wireless Mouse", price: 44.99, category: "Accessories", rating: 4.6, reviews: 312, image: "https://images.unsplash.com/photo-1527814050087-3796bba9ff05?w=300&h=300&fit=crop" },
  { id: 12, name: "LED Desk Lamp", price: 39.99, category: "Accessories", rating: 4.3, reviews: 87, image: "https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=300&h=300&fit=crop" }
];

let carts = {};
let orders = [];
let nextOrderId = 1001;

function generateToken(userId) {
  return Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString('base64');
}

// AUTH ROUTES (NO MIDDLEWARE)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken(user.id);
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const newUser = {
    id: users.length + 1,
    email,
    password,
    name
  };

  users.push(newUser);
  const token = generateToken(newUser.id);
  
  res.json({
    token,
    user: { id: newUser.id, email: newUser.email, name: newUser.name }
  });
});

// PRODUCTS ROUTES (NO AUTH NEEDED)
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// PROTECTED ROUTES - CART
app.get('/api/cart', verifyToken, (req, res) => {
  const cart = carts[req.userId] || [];
  res.json(cart);
});

app.post('/api/cart/add', verifyToken, (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);

  if (!product) return res.status(404).json({ error: 'Product not found' });

  if (!carts[req.userId]) carts[req.userId] = [];

  const existingItem = carts[req.userId].find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += quantity;
  } else {
    carts[req.userId].push({
      id: productId,
      name: product.name,
      price: product.price,
      qty: quantity,
      image: product.image
    });
  }

  res.json({ success: true, cart: carts[req.userId] });
});

app.put('/api/cart/:itemId', verifyToken, (req, res) => {
  const { quantity } = req.body;
  const itemId = parseInt(req.params.itemId);

  if (!carts[req.userId]) return res.status(404).json({ error: 'Cart not found' });

  const item = carts[req.userId].find(item => item.id === itemId);
  if (!item) return res.status(404).json({ error: 'Item not found' });

  if (quantity <= 0) {
    carts[req.userId] = carts[req.userId].filter(item => item.id !== itemId);
  } else {
    item.qty = quantity;
  }

  res.json({ success: true, cart: carts[req.userId] });
});

app.delete('/api/cart/:itemId', verifyToken, (req, res) => {
  const itemId = parseInt(req.params.itemId);

  if (!carts[req.userId]) return res.status(404).json({ error: 'Cart not found' });

  carts[req.userId] = carts[req.userId].filter(item => item.id !== itemId);

  res.json({ success: true, cart: carts[req.userId] });
});

app.delete('/api/cart', verifyToken, (req, res) => {
  carts[req.userId] = [];
  res.json({ success: true });
});

// PROTECTED ROUTES - ORDERS
app.post('/api/orders/create', verifyToken, (req, res) => {
  const cart = carts[req.userId];
  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const order = {
    id: nextOrderId++,
    userId: req.userId,
    items: cart,
    total: parseFloat(total.toFixed(2)),
    status: 'delivered',
    date: new Date().toISOString()
  };

  orders.push(order);
  carts[req.userId] = [];

  res.json({ success: true, order });
});

app.get('/api/orders', verifyToken, (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.userId);
  res.json(userOrders);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📦 Test Login: email: test@example.com, password: test123`);
});
