CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  image VARCHAR(255),
  stock INT DEFAULT 100,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_cart (user_id, product_id)
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  payment_status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
  order_status ENUM('processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'processing',
  razorpay_order_id VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO users (name, email, password, role) VALUES
('Demo User', 'user@example.com', '$2b$10$8JfHBTzz3l5Ps1N5m6K8K.zZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z', 'user'),
('Admin', 'admin@avc.com', '$2b$10$8JfHBTzz3l5Ps1N5m6K8K.zZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z', 'admin');

INSERT INTO products (name, description, price, category, image, stock) VALUES
('Wireless Headphones', 'Premium noise-cancelling headphones with 30-hour battery', 4999, 'Electronics', 'https://via.placeholder.com/300x300?text=Headphones', 50),
('USB-C Cable', '2m fast charging cable for all devices', 299, 'Accessories', 'https://via.placeholder.com/300x300?text=Cable', 200),
('Phone Stand', 'Adjustable metal phone stand for desk', 899, 'Accessories', 'https://via.placeholder.com/300x300?text=Stand', 75),
('Laptop Bag', 'Professional laptop backpack 17 inch capacity', 1999, 'Bags', 'https://via.placeholder.com/300x300?text=Bag', 30),
('Mechanical Keyboard', 'RGB mechanical gaming keyboard with switches', 5999, 'Electronics', 'https://via.placeholder.com/300x300?text=Keyboard', 40),
('Wireless Mouse', 'Precision wireless mouse with 12-month battery', 1299, 'Electronics', 'https://via.placeholder.com/300x300?text=Mouse', 60),
('Monitor Arm', 'VESA mount adjustable monitor stand', 2999, 'Accessories', 'https://via.placeholder.com/300x300?text=Arm', 25),
('USB Hub', '7-port USB 3.0 hub with power adapter', 1499, 'Accessories', 'https://via.placeholder.com/300x300?text=Hub', 100);
