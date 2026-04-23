// ===== PRODUCTS DATABASE =====
const productsDB = [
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

// ===== AUTHENTICATION HELPERS =====
function isAuthenticated() {
    return !!localStorage.getItem('token');
}

function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
}

// ===== CART MANAGEMENT =====
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId, name, price) {
    if (!isAuthenticated()) {
        window.location.href = '/login.html';
        return;
    }

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        const product = productsDB.find(p => p.id === productId);
        cart.push({
            id: productId,
            name: name,
            price: price,
            qty: 1,
            image: product ? product.image : 'https://via.placeholder.com/300?text=Product'
        });
    }

    saveCart(cart);
    updateCartCount();
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.qty, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

function goToCart() {
    window.location.href = '/cart.html';
}

// ===== PRODUCT HELPERS =====
function getAllProducts() {
    return productsDB;
}

function getProductById(id) {
    return productsDB.find(p => p.id === parseInt(id));
}

// ===== HEADER & ACCOUNT =====
function updateHeader() {
    const accountBtn = document.getElementById('accountBtn');
    const accountText = document.getElementById('accountText');

    if (!accountBtn) return;

    if (isAuthenticated()) {
        const user = getUser();
        accountText.textContent = user ? user.name.split(' ')[0] : 'Account';
        accountBtn.onclick = () => {
            const menu = document.createElement('div');
            menu.className = 'account-menu';
            menu.innerHTML = `
                <div style="padding: 15px; background: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); position: absolute; top: 50px; right: 0; z-index: 1000; min-width: 150px;">
                    <button onclick="logout()" style="width: 100%; padding: 10px; background: #ff4757; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            `;
            accountBtn.appendChild(menu);
        };
    } else {
        accountText.textContent = 'Login';
        accountBtn.onclick = () => {
            window.location.href = '/login.html';
        };
    }

    updateCartCount();
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ===== CHECKOUT =====
async function placeOrder() {
    if (!isAuthenticated()) {
        window.location.href = '/login.html';
        return;
    }

    const cart = getCart();
    if (cart.length === 0) {
        showToast('❌ Cart is empty');
        return;
    }

    const token = localStorage.getItem('token');

    try {
        const res = await fetch('http://localhost:3000/api/orders/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ items: cart })
        });

        const data = await res.json();

        if (!res.ok) {
            showToast('❌ ' + (data.error || 'Order failed'));
            return;
        }

        localStorage.setItem('cart', JSON.stringify([]));
        updateCartCount();
        showToast('✅ Order placed successfully!');
        setTimeout(() => {
            window.location.href = '/orders.html';
        }, 1500);
    } catch (error) {
        showToast('❌ Connection error');
    }
}

function goToCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('❌ Cart is empty');
        return;
    }
    if (!isAuthenticated()) {
        window.location.href = '/login.html';
        return;
    }
    window.location.href = '/checkout.html';
}
