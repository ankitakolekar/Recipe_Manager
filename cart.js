// cart.js - Shopping Cart Management for Recipe Manager

const STORAGE_CART = 'recipeCart';
const SHIPPING_CHARGE = 40;
const FREE_SHIPPING_THRESHOLD = 500;

// DOM Elements
const cartItemsList = document.getElementById('cart-items-list');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const cartItemCount = document.getElementById('cart-item-count');
const shippingCost = document.getElementById('shipping-cost');
const checkoutBtn = document.getElementById('checkout-btn');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const searchInput = document.getElementById('searchInput');

// Load cart from localStorage
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART) || '[]';
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartCount();
}

// Update cart count badge
function updateCartCount() {
  const cart = loadCart();
  const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  
  const countElements = document.querySelectorAll('.cart-count');
  countElements.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

// Format currency
function formatPrice(num) {
  return Number(num).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Update quantity
function updateQuantity(id, delta) {
  const cart = loadCart();
  const updated = cart.map(item => {
    if (item.id === id) {
      const newQty = Math.max(1, Math.min(10, (Number(item.quantity) || 1) + delta));
      return { ...item, quantity: newQty };
    }
    return item;
  });
  saveCart(updated);
  renderCart();
}

// Remove item from cart
function removeItem(id) {
  const cart = loadCart();
  const item = cart.find(i => i.id === id);
  
  if (item && confirm(`Remove "${item.title}" from cart?`)) {
    const updated = cart.filter(i => i.id !== id);
    saveCart(updated);
    renderCart();
    
    // Show success message
    showNotification('Item removed from cart', 'success');
  }
}

// Show notification
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : '#667eea'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Get category emoji
function getCategoryEmoji(category) {
  const emojiMap = {
    biryani: '🍛',
    pizza: '🍕',
    burger: '🍔',
    pasta: '🍝',
    cake: '🍰',
    other: '🧩'
  };
  return emojiMap[category?.toLowerCase()] || '🍽️';
}

// Render cart
function renderCart() {
  const cart = loadCart();
  cartItemsList.innerHTML = '';

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + (price * qty);
  }, 0);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (cart.length > 0 ? SHIPPING_CHARGE : 0);
  const total = subtotal + shipping;
  
  // Calculate total item count (sum of all quantities)
  const totalItemCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

  // Update summary
  cartSubtotal.textContent = `₹${formatPrice(subtotal)}`;
  cartTotal.textContent = `₹${formatPrice(total)}`;
  cartItemCount.textContent = totalItemCount;
  shippingCost.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;

  // Update shipping note
  const shippingInfo = document.getElementById('shipping-info');
  if (subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD) {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingInfo.querySelector('.shipping-note').textContent = 
      `Add ₹${formatPrice(remaining)} more for FREE delivery!`;
    shippingInfo.querySelector('.shipping-note').style.background = '#fef3c7';
    shippingInfo.querySelector('.shipping-note').style.color = '#92400e';
  } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingInfo.querySelector('.shipping-note').textContent = 
      '🎉 You got FREE delivery!';
    shippingInfo.querySelector('.shipping-note').style.background = '#d1fae5';
    shippingInfo.querySelector('.shipping-note').style.color = '#065f46';
  }

  // Toggle empty state
  if (cart.length === 0) {
    emptyCartMsg.style.display = 'block';
    checkoutBtn.disabled = true;
    return;
  } else {
    emptyCartMsg.style.display = 'none';
    checkoutBtn.disabled = false;
  }

  // Render each cart item
  cart.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.className = 'cart-item-card';
    
    const itemPrice = Number(item.price) || 0;
    const itemQty = Number(item.quantity) || 1;
    const itemTotal = itemPrice * itemQty;
    
    const difficultyClass = (item.difficulty || 'medium').toLowerCase();
    const categoryEmoji = getCategoryEmoji(item.category);

    itemCard.innerHTML = `
      <img src="${escapeHtml(item.image || 'https://via.placeholder.com/120')}" 
           alt="${escapeHtml(item.title)}" 
           class="item-image" />
      
      <div class="item-details">
        <h3 class="item-title">${escapeHtml(item.title)}</h3>
        
        <div class="item-meta">
          <span class="item-category">${categoryEmoji} ${escapeHtml(item.category || 'Recipe')}</span>
          <span class="item-difficulty ${difficultyClass}">${escapeHtml(item.difficulty || 'Medium')}</span>
          ${item.times ? `<span style="color: #6b7280; font-size: 0.9rem">⏱️ ${item.times} min</span>` : ''}
        </div>
        
        <div class="item-price">₹${formatPrice(itemPrice)}</div>
        
        <div class="item-actions">
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateQuantity('${escapeHtml(item.id)}', -1)" aria-label="Decrease quantity">-</button>
            <span class="qty-display">${itemQty}</span>
            <button class="qty-btn" onclick="updateQuantity('${escapeHtml(item.id)}', 1)" aria-label="Increase quantity">+</button>
          </div>
          <div class="item-total">Total: ₹${formatPrice(itemTotal)}</div>
        </div>
      </div>
      
      <button class="btn-remove-item" onclick="removeItem('${escapeHtml(item.id)}')">
        🗑️ Remove
      </button>
    `;

    cartItemsList.appendChild(itemCard);
  });
}

// Escape HTML
function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[s]);
}

// Checkout handler
function handleCheckout() {
  const cart = loadCart();
  if (cart.length === 0) return;

  const total = cartTotal.textContent;
  const itemCount = cart.length;

  // In a real app, redirect to checkout page
  if (confirm(`Proceed to checkout?\n\nItems: ${itemCount}\nTotal: ${total}\n\nThis will clear your cart in this demo.`)) {
    // Clear cart
    localStorage.removeItem(STORAGE_CART);
    updateCartCount();
    renderCart();
    
    showNotification('Order placed successfully! 🎉', 'success');
    
    // Redirect to home after 2 seconds
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 2000);
  }
}

// Search functionality (filter recipes in cart)
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const cartItems = document.querySelectorAll('.cart-item-card');
    
    cartItems.forEach(item => {
      const title = item.querySelector('.item-title').textContent.toLowerCase();
      if (title.includes(searchTerm)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();
  
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', handleCheckout);
  }
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { loadCart, saveCart, updateCartCount };
}
