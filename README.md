# ShopHub - Full Stack E-Commerce Platform

Complete Amazon/Flipkart style e-commerce website with payment integration and admin panel.

## 🎯 Features

✅ **User Features**
- User authentication (Register/Login)
- Product catalog with filters & sorting
- Shopping cart management
- Checkout with address form
- Razorpay payment integration
- Order history & tracking

✅ **Admin Features**
- Admin dashboard with analytics
- Add/Edit/Delete products
- Manage orders & update status
- View all orders with customer details
- Real-time statistics

✅ **Technical**
- JWT authentication
- MySQL database
- RESTful API
- Responsive design
- Modern UI with Bootstrap 5

---

## 📋 Project Structure

```
av champs/
├── server.js
├── db.js
├── middleware.js
├── package.json
├── .env
├── DATABASE_SETUP.sql
├── routes/
│   ├── auth.js
│   ├── products.js
│   ├── cart.js
│   ├── orders.js
│   ├── payment.js
│   └── admin.js
└── public/
    ├── index.html
    ├── products.html
    ├── product.html
    ├── cart.html
    ├── checkout.html
    ├── login.html
    ├── register.html
    ├── orders.html
    ├── style.css
    ├── script.js
    └── admin/
        ├── admin.html
        ├── add-product.html
        ├── manage-products.html
        └── manage-orders.html
```

---

## 🚀 Setup Instructions

### 1. **Install Node.js**
- Download from: https://nodejs.org/
- Install version 14+ (LTS recommended)

### 2. **Install MySQL**
- Download from: https://www.mysql.com/downloads/mysql/
- Install and start MySQL server
- Default credentials: root / (no password)

### 3. **Clone/Setup Project**
```bash
cd "c:\Users\SHYAM KUMAR\OneDrive\Desktop\codes\av champs"
```

### 4. **Install Dependencies**
```bash
npm install
```

### 5. **Setup Database**
```bash
mysql -u root -p < DATABASE_SETUP.sql
```
- When prompted for password, press Enter if no password is set
- This creates the database with sample data

### 6. **Configure Environment**
Edit `.env` file (already created):
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce
JWT_SECRET=your_secret_key_here
RAZORPAY_KEY_ID=rzp_test_1DP5mmOlF5G5ag
RAZORPAY_KEY_SECRET=w2uGRveFPZDOjJwwI1d8aFLK
```

### 7. **Start Backend Server**
```bash
npm start
```
Server runs on: http://localhost:5000

### 8. **Open Frontend**
- Open browser and go to: http://localhost:5000/index.html
- OR Open any HTML file from the `public` folder

---

## 🧪 Test Credentials

### User Login
- **Email:** john@example.com
- **Password:** password
- **Action:** Click Login → Go to Products → Add to cart → Checkout

### Admin Login
- **Email:** admin@ecommerce.com
- **Password:** admin123
- **Access:** Click Admin link on navbar → Login

### Razorpay Test Payment
- Use test card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- Click "Pay" → Complete payment test

---

## 📱 Pages Overview

### User Pages
| Page | URL | Features |
|------|-----|----------|
| Homepage | `/index.html` | Featured products, hero banner |
| Products | `/products.html` | Filters, sorting, product grid |
| Product Detail | `/product.html?id=1` | Full specs, add to cart |
| Cart | `/cart.html` | Add/remove items, qty update |
| Checkout | `/checkout.html` | Address form, Razorpay payment |
| Orders | `/orders.html` | Order history, tracking |
| Login | `/login.html` | User authentication |
| Register | `/register.html` | New account creation |

### Admin Pages
| Page | URL | Features |
|------|-----|----------|
| Dashboard | `/admin/admin.html` | Stats, quick actions |
| Add Product | `/admin/add-product.html` | Create new product |
| Manage Products | `/admin/manage-products.html` | Edit/delete products |
| Manage Orders | `/admin/manage-orders.html` | Update order status |

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/all` - Get categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update/:product_id` - Update qty
- `DELETE /api/cart/remove/:product_id` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders/create` - Create order
- `PUT /api/orders/:id/payment` - Update payment status

### Payment
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify-payment` - Verify payment

### Admin
- `POST /api/admin/login` - Admin login
- `POST /api/admin/products` - Add product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id` - Update order status
- `GET /api/admin/dashboard` - Dashboard stats

---

## 🗄 Database Schema

### users
```sql
id, name, email, password (hashed), role (user/admin), created_at
```

### products
```sql
id, name, description, price, category, image, stock, created_at
```

### cart
```sql
id, user_id, product_id, quantity
```

### orders
```sql
id, user_id, total_price, payment_status, order_status, 
razorpay_order_id, razorpay_payment_id, created_at
```

### order_items
```sql
id, order_id, product_id, quantity, price
```

---

## 🎨 UI Features

✅ Modern blue theme (Amazon/Flipkart style)
✅ Fully responsive design
✅ Bootstrap 5 components
✅ Smooth animations & transitions
✅ Professional card layouts
✅ Toast alerts for feedback
✅ Modal dialogs for actions
✅ Clean navbar with search

---

## 🔒 Security

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Admin role-based access control
- ✅ Razorpay payment signature verification
- ✅ SQL injection protection (parameterized queries)

---

## 🛠 Troubleshooting

### "Cannot find module 'mysql2'"
```bash
npm install mysql2/promise
```

### "Port 5000 already in use"
Change PORT in `.env` or kill process using port 5000

### "Database connection failed"
- Ensure MySQL is running
- Check credentials in `.env`
- Run `DATABASE_SETUP.sql` again

### "Cors error"
- Backend must be running on `http://localhost:5000`
- Check CORS is enabled in server.js

### "Payment not working"
- Use test Razorpay credentials (already in .env)
- Use test card: 4111 1111 1111 1111

---

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "mysql2/promise": "^3.0.1",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.0",
  "cors": "^2.8.5",
  "razorpay": "^2.8.2",
  "body-parser": "^1.20.2"
}
```

---

## 🚢 Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` in `.env`
2. Change `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` (use live keys)
3. Configure MySQL with strong credentials
4. Enable HTTPS
5. Add environment validation
6. Set up proper logging

---

## 📞 Support

For issues or questions, check:
- Database error logs
- Browser console (F12)
- Network tab in DevTools
- Terminal output for server errors

---

## 📄 License

This project is open-source and free to use.

---

**Built with ❤️ using Node.js, Express, MySQL & Bootstrap**
