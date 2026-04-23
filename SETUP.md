# 🚀 AV CHAMPS - SETUP GUIDE

## ⚠️ IMPORTANT: Install MySQL First

You must install MySQL before running the project. This is required for the database.

### Install MySQL (5 minutes)

1. Download: https://www.mysql.com/downloads/mysql/
2. Run installer
3. During installation:
   - Set password: `root`
   - User: `root`
4. Finish installation

### Verify MySQL Installation

Open Command Prompt and type:
```bash
mysql -u root -p
```

Enter password: `root`

If it works, you'll see `mysql>`. Type `EXIT;` to exit.

---

## 🔧 Setup Steps

### Step 1: Open Terminal/CMD
```bash
cd "c:\Users\SHYAM KUMAR\OneDrive\Desktop\codes\av champs"
```

### Step 2: Create Database
```bash
mysql -u root -p < DATABASE_SETUP.sql
```
Enter password: `root`

This creates the database with 8 sample products.

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Server
```bash
npm start
```

You should see:
```
✅ Server running on http://localhost:5000
```

### Step 5: Open Browser
```
http://localhost:5000
```

---

## 🧪 Test the Website

1. **View Products**
   - Go to Products page
   - See all 8 products

2. **Register**
   - Click Register
   - Create an account

3. **Login**
   - Email: user@example.com
   - Password: password

4. **Add to Cart**
   - Click any product
   - View details
   - Add to cart

5. **Checkout**
   - Go to cart
   - Go to checkout
   - Fill address form
   - Place order

---

## ✅ If Products Not Loading

**Problem:** "Failed to load products"

**Solution:** MySQL is not running

**Fix:**
1. Open Command Prompt
2. Type: `mysql -u root -p`
3. Enter password: `root`
4. If it connects, MySQL is running
5. Exit with: `EXIT;`
6. Restart your server: `npm start` (Ctrl+C to stop, then run again)

---

## 📁 Project Structure

```
backend/
  server.js         - Main server
  db.js             - Database connection
  middleware.js     - Auth middleware
  routes/           - API endpoints
    auth.js         - Login/Register
    products.js     - Product listing
    cart.js         - Cart management
    orders.js       - Order management
    payment.js      - Payment gateway
    admin.js        - Admin functions

frontend/
  index.html        - Homepage
  products.html     - Product listing
  product.html      - Product detail
  login.html        - Login page
  register.html     - Register page
  cart.html         - Shopping cart
  checkout.html     - Checkout
  orders.html       - Order history
  style.css         - Styling
  script.js         - API & helpers
```

---

## 🗄 Database

Database: `ecommerce`

Tables:
- users (2 sample users)
- products (8 sample products)
- cart (empty)
- orders (empty)
- order_items (empty)

---

## 🔑 Test Credentials

**Demo User:**
- Email: user@example.com
- Password: password

**Admin:**
- Email: admin@avc.com
- Password: admin123

---

## 📱 Features

✅ Product catalog
✅ Shopping cart
✅ User authentication
✅ Checkout system
✅ Order management
✅ Modern UI
✅ Responsive design

---

## 🐛 Troubleshooting

### "mysql: command not found"
- MySQL is not installed
- Download and install from: https://www.mysql.com/downloads/mysql/
- Add to PATH manually if needed

### "Access denied for user 'root'"
- Wrong password
- Try: mysql -u root (no password)
- Or reinstall MySQL and set password to: root

### "Unknown database 'ecommerce'"
- Run: mysql -u root -p < DATABASE_SETUP.sql
- Enter password: root

### "Failed to load products"
- Make sure MySQL is running
- Check .env file (DB_PASSWORD=root)
- Restart server: npm start

### "Port 5000 already in use"
- Change PORT in .env
- Or kill process using port 5000

---

## ✨ Done!

Your AV Champs e-commerce website is ready.

Start with: `npm start`

Open: `http://localhost:5000`

Enjoy! 🎉
