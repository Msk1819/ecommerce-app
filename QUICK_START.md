# ⚡ QUICK START GUIDE

## Install & Run in 5 Minutes

### Step 1: Install Node.js & MySQL
- Download Node.js: https://nodejs.org/ (LTS)
- Download MySQL: https://www.mysql.com/downloads/mysql/
- Install both and start MySQL server

### Step 2: Open Terminal
```bash
cd "c:\Users\SHYAM KUMAR\OneDrive\Desktop\codes\av champs"
```

### Step 3: Setup Database
```bash
mysql -u root -p < DATABASE_SETUP.sql
```
(Press Enter if no password)

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Start Server
```bash
npm start
```

### Step 6: Open Website
Go to: http://localhost:5000/index.html

---

## 🧪 Test the Website

### 1. Browse Products
- Click "Products" → See all products
- Use filters to search by category
- Click product to view details

### 2. Login & Shop
- Click "Login"
- Email: `john@example.com`
- Password: `password`
- Add items to cart → Checkout

### 3. Complete Payment
- Fill delivery address
- Click "Pay with Razorpay"
- Use test card: `4111 1111 1111 1111`
- Any future expiry date
- Any 3-digit CVV
- Click Pay button

### 4. View Orders
- After payment → See order confirmation
- Click "Orders" → View order history

### 5. Admin Panel
- On navbar → Click "Admin" (appears after login)
- Email: `admin@ecommerce.com`
- Password: `admin123`
- Add/Edit/Delete products
- Manage customer orders

---

## 📁 Project Files

```
✓ server.js                    - Main backend server
✓ db.js                        - Database connection
✓ middleware.js                - Auth & admin checks
✓ .env                         - Configuration
✓ package.json                 - Dependencies
✓ DATABASE_SETUP.sql           - Database schema
├ routes/
│  ├ auth.js                   - Login/Register API
│  ├ products.js               - Product listing API
│  ├ cart.js                   - Cart management API
│  ├ orders.js                 - Orders API
│  ├ payment.js                - Razorpay integration
│  └ admin.js                  - Admin API
└ public/
   ├ index.html                - Homepage
   ├ products.html             - Products page
   ├ product.html              - Product details
   ├ cart.html                 - Shopping cart
   ├ checkout.html             - Checkout with payment
   ├ login.html                - Login page
   ├ register.html             - Registration page
   ├ orders.html               - My orders page
   ├ style.css                 - All styling
   ├ script.js                 - Frontend logic
   └ admin/
      ├ admin.html             - Admin dashboard
      ├ add-product.html       - Add product form
      ├ manage-products.html   - Edit/Delete products
      └ manage-orders.html     - Manage customer orders
```

---

## ✅ What's Included

### Frontend
- 8 User pages (responsive, mobile-friendly)
- 4 Admin pages (dashboard, products, orders)
- Modern blue theme with Bootstrap 5
- Vanilla JavaScript (no frameworks)

### Backend
- Node.js + Express server
- 6 API modules (auth, products, cart, orders, payment, admin)
- JWT authentication
- MySQL database with 5 tables
- Razorpay payment gateway

### Features
- User registration & login
- Product catalog with filters & sorting
- Shopping cart (add/remove/update)
- Checkout with address form
- Razorpay test payment
- Order management
- Admin analytics dashboard
- Product CRUD operations
- Order status tracking

---

## 🔑 Test Credentials

**User Login:**
- Email: john@example.com
- Password: password

**Admin Login:**
- Email: admin@ecommerce.com  
- Password: admin123

**Test Payment Card:**
- Number: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

---

## 🆘 Common Issues

**"Port 5000 in use"** → Change PORT in .env

**"Cannot find module"** → Run `npm install` again

**"MySQL connection failed"** → Start MySQL service, check .env credentials

**"Database not found"** → Run `mysql -u root -p < DATABASE_SETUP.sql`

**"Payment not working"** → Use test card numbers in Razorpay docs

---

## 📝 Notes

- All files are pre-configured and ready to use
- Test data (8 sample products) is included
- Admin user is pre-created
- Razorpay uses TEST mode (no real charges)
- Bcryptjs is used for password hashing
- JWT tokens valid for 7 days

---

## 🎉 You're All Set!

Your complete e-commerce website is ready. Start with Step 1 above and you'll have a fully working platform in minutes!

Questions? Check README.md for detailed documentation.
