/* ============================================================
   HOTEL NEW BORN – script.js
   Full cart, order system, menu, WhatsApp notification
   ============================================================ */

// SMS notification number (restaurant owner)
const SMS_NUMBER = '7395881571';

// ============================================================
// MENU DATA – South Indian Cuisine with Unsplash images
// ============================================================
const menuItems = [
  // ---- BREAKFAST ----
  {
    id: 1, name: "Idli Sambar", category: "breakfast",
    price: 80, emoji: "🍚",
    img: "images/food.jpg",
    desc: "Fluffy steamed rice cakes served with piping hot sambar and two chutneys.",
    veg: true, badge: "bestseller"
  },
  {
    id: 2, name: "Masala Dosa", category: "breakfast",
    price: 120, emoji: "🥞",
    img: "images/food.jpg",
    desc: "Crispy golden crepe filled with spiced potato masala, served with sambar & chutneys.",
    veg: true, badge: "bestseller"
  },
  {
    id: 3, name: "Plain Dosa", category: "breakfast",
    price: 90, emoji: "🥞",
    img: "images/food.jpg",
    desc: "Classic thin, crispy dosa served with coconut chutney and sambar.",
    veg: true, badge: null
  },
  {
    id: 4, name: "Rava Dosa", category: "breakfast",
    price: 110, emoji: "🥞",
    img: "images/food.jpg",
    desc: "Crispy semolina dosa with a lacy texture, served with chutneys.",
    veg: true, badge: null
  },
  {
    id: 5, name: "Medu Vada", category: "breakfast",
    price: 70, emoji: "🍩",
    img: "images/food.jpg",
    desc: "Crispy lentil fritters served hot with sambar and fresh coconut chutney.",
    veg: true, badge: null
  },
  {
    id: 6, name: "Idli Vada Combo", category: "breakfast",
    price: 130, emoji: "🍱",
    img: "images/food.jpg",
    desc: "2 idlis + 2 vadas with sambar and 2 chutneys – the perfect combo!",
    veg: true, badge: "bestseller"
  },
  {
    id: 7, name: "Pongal", category: "breakfast",
    price: 90, emoji: "🍲",
    img: "images/food.jpg",
    desc: "Creamy rice and lentil porridge tempered with ghee, pepper, and cashews.",
    veg: true, badge: null
  },
  {
    id: 8, name: "Upma", category: "breakfast",
    price: 70, emoji: "🥣",
    img: "images/food.jpg",
    desc: "Seasoned semolina with vegetables and peanuts, served with coconut chutney.",
    veg: true, badge: null
  },

  // ---- LUNCH ----
  {
    id: 9, name: "Veg Thali", category: "lunch",
    price: 180, emoji: "🍛",
    img: "images/food.jpg",
    desc: "Unlimited rice, sambar, rasam, 3 curries, papad, pickle & payasam on banana leaf.",
    veg: true, badge: "bestseller"
  },
  {
    id: 10, name: "Non-Veg Thali", category: "lunch",
    price: 250, emoji: "🍗",
    img: "images/food.jpg",
    desc: "Rice, sambar, rasam, chicken curry, mutton gravy, egg, papad, pickle & dessert.",
    veg: false, badge: "bestseller"
  },
  {
    id: 11, name: "Sambar Rice", category: "lunch",
    price: 120, emoji: "🍚",
    img: "images/food.jpg",
    desc: "Wholesome rice mixed with flavourful sambar, served with pappad and pickle.",
    veg: true, badge: null
  },
  {
    id: 12, name: "Curd Rice", category: "lunch",
    price: 100, emoji: "🍚",
    img: "images/food.jpg",
    desc: "Cool and soothing curd rice tempered with mustard and curry leaves.",
    veg: true, badge: null
  },
  {
    id: 13, name: "Lemon Rice", category: "lunch",
    price: 110, emoji: "🍚",
    img: "images/food.jpg",
    desc: "Tangy rice with lemon, turmeric, peanuts, and tempering spices.",
    veg: true, badge: null
  },
  {
    id: 14, name: "Rasam Rice", category: "lunch",
    price: 100, emoji: "🍲",
    img: "images/food.jpg",
    desc: "Light pepper rasam served over steamed rice with a dollop of ghee.",
    veg: true, badge: null
  },
  {
    id: 15, name: "Egg Curry Rice", category: "lunch",
    price: 150, emoji: "🥚",
    img: "images/food.jpg",
    desc: "Spicy South Indian egg curry served with steamed rice.",
    veg: false, badge: null
  },
  {
    id: 16, name: "Fish Curry Rice", category: "lunch",
    price: 200, emoji: "🐟",
    img: "images/food.jpg",
    desc: "Traditional coastal fish curry cooked in tamarind and coconut, served with rice.",
    veg: false, badge: null
  },

  // ---- DINNER ----
  {
    id: 17, name: "Hyderabadi Dum Biryani", category: "dinner",
    price: 280, emoji: "🍲",
    img: "images/biryani.jpg",
    desc: "Slow-cooked aromatic chicken biryani in the traditional dum style with saffron.",
    veg: false, badge: "bestseller"
  },
  {
    id: 18, name: "Mutton Biryani", category: "dinner",
    price: 320, emoji: "🍲",
    img: "images/food.jpg",
    desc: "Tender mutton pieces slow-cooked with basmati rice and aromatic whole spices.",
    veg: false, badge: null
  },
  {
    id: 19, name: "Veg Biryani", category: "dinner",
    price: 200, emoji: "🍲",
    img: "images/food.jpg",
    desc: "Fragrant basmati rice cooked with seasonal vegetables and dum spices.",
    veg: true, badge: null
  },
  {
    id: 20, name: "Parotta with Chicken Curry", category: "dinner",
    price: 160, emoji: "🫓",
    img: "images/food.jpg",
    desc: "Flaky layered Kerala parotta with spicy, rich chicken curry.",
    veg: false, badge: "bestseller"
  },
  {
    id: 21, name: "Parotta with Veg Kurma", category: "dinner",
    price: 130, emoji: "🫓",
    img: "images/food.jpg",
    desc: "Flaky parotta served with creamy mixed vegetable kurma.",
    veg: true, badge: null
  },
  {
    id: 22, name: "Appam with Stew", category: "dinner",
    price: 150, emoji: "🥘",
    img: "images/food.jpg",
    desc: "Soft lacy appam served with coconut milk vegetable or chicken stew.",
    veg: false, badge: null
  },
  {
    id: 23, name: "Kothu Parotta", category: "dinner",
    price: 170, emoji: "🔪",
    img: "images/food.jpg",
    desc: "Shredded parotta stir-fried with eggs, vegetables, and spicy masala.",
    veg: false, badge: null
  },

  // ---- SNACKS ----
  {
    id: 24, name: "Bajji Plate", category: "snacks",
    price: 80, emoji: "🌶️",
    img: "images/food.jpg",
    desc: "Crispy batter-fried plantain and onion bajjis served with mint chutney.",
    veg: true, badge: null
  },
  {
    id: 25, name: "Bonda", category: "snacks",
    price: 70, emoji: "🟡",
    img: "images/food.jpg",
    desc: "Deep-fried potato dumplings with a crispy exterior, served with sambar.",
    veg: true, badge: null
  },
  {
    id: 26, name: "Sundal", category: "snacks",
    price: 60, emoji: "🫘",
    img: "images/food.jpg",
    desc: "Boiled chickpeas tempered with coconut, mustard, and curry leaves.",
    veg: true, badge: null
  },
  {
    id: 27, name: "Murukku", category: "snacks",
    price: 50, emoji: "🌀",
    img: "images/food.jpg",
    desc: "Traditional crunchy rice flour spirals, perfectly spiced.",
    veg: true, badge: null
  },
  {
    id: 28, name: "Bread Omelette", category: "snacks",
    price: 90, emoji: "🍳",
    img: "images/food.jpg",
    desc: "Spicy masala omelette served between buttered bread slices.",
    veg: false, badge: null
  },

  // ---- DRINKS ----
  {
    id: 29, name: "Filter Coffee", category: "drinks",
    price: 40, emoji: "☕",
    img: "images/coffee.jpg",
    desc: "Authentic South Indian decoction coffee served in a traditional steel tumbler.",
    veg: true, badge: "bestseller"
  },
  {
    id: 30, name: "Masala Tea", category: "drinks",
    price: 35, emoji: "🍵",
    img: "images/food.jpg",
    desc: "Ginger and cardamom-spiced tea, freshly brewed.",
    veg: true, badge: null
  },
  {
    id: 31, name: "Buttermilk (Moru)", category: "drinks",
    price: 40, emoji: "🥛",
    img: "images/food.jpg",
    desc: "Chilled salted buttermilk with ginger, cumin, and curry leaves.",
    veg: true, badge: null
  },
  {
    id: 32, name: "Mango Lassi", category: "drinks",
    price: 80, emoji: "🥭",
    img: "images/food.jpg",
    desc: "Creamy mango lassi made with Alphonso mangoes and chilled yogurt.",
    veg: true, badge: null
  },
  {
    id: 33, name: "Fresh Lime Soda", category: "drinks",
    price: 60, emoji: "🍋",
    img: "images/food.jpg",
    desc: "Refreshing lime soda, sweet, salt, or mixed — your choice!",
    veg: true, badge: null
  },
  {
    id: 34, name: "Tender Coconut Water", category: "drinks",
    price: 70, emoji: "🥥",
    img: "images/food.jpg",
    desc: "Fresh tender coconut water served chilled with coconut flesh.",
    veg: true, badge: null
  },

  // ---- DESSERTS ----
  {
    id: 35, name: "Payasam", category: "desserts",
    price: 90, emoji: "🍮",
    img: "images/food.jpg",
    desc: "Rich, creamy rice and vermicelli kheer made with milk, jaggery, and cardamom.",
    veg: true, badge: "bestseller"
  },
  {
    id: 36, name: "Kesari", category: "desserts",
    price: 70, emoji: "🟠",
    img: "images/food.jpg",
    desc: "Semolina halwa in saffron-yellow with ghee, cashews, and raisins.",
    veg: true, badge: null
  },
  {
    id: 37, name: "Gulab Jamun", category: "desserts",
    price: 80, emoji: "🍡",
    img: "images/food.jpg",
    desc: "Soft, spongy milk solid dumplings soaked in rose-flavoured sugar syrup.",
    veg: true, badge: null
  },
  {
    id: 38, name: "Unniyappam", category: "desserts",
    price: 90, emoji: "🍪",
    img: "images/food.jpg",
    desc: "Kerala-style sweet appam made with rice, jaggery, banana, and sesame seeds.",
    veg: true, badge: null
  }
];

// ============================================================
// CART STATE
// ============================================================
let cart = [];
let orderDetails = {};

// ============================================================
// RENDER MENU
// ============================================================
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === filter);

  grid.innerHTML = '';

  filtered.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'menu-card fade-in';
    card.style.transitionDelay = `${index * 0.04}s`;
    card.dataset.category = item.category;

    let badgeHtml = '';
    if (item.badge === 'bestseller') {
      badgeHtml = `<div class="menu-card-badge bestseller">⭐ Best Seller</div>`;
    }

    const vegIndicator = item.veg
      ? `<span class="menu-card-veg-indicator"><span class="veg-dot filled"></span> Veg</span>`
      : `<span class="menu-card-veg-indicator"><span class="nonveg-dot"></span> Non-Veg</span>`;

    const categoryLabels = {
      breakfast: '🌅 Breakfast',
      lunch:     '☀️ Lunch',
      dinner:    '🌙 Dinner',
      snacks:    '🍢 Snacks',
      drinks:    '☕ Drinks',
      desserts:  '🍮 Desserts'
    };

    card.innerHTML = `
      ${badgeHtml}
      <div class="menu-card-img" style="overflow:hidden; position:relative;">
        <img
          class="menu-card-img-inner"
          src="${item.img}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\"menu-card-emoji\\">${item.emoji}</div>';"
        />
      </div>
      <div class="menu-card-body">
        <span class="menu-card-tag">${categoryLabels[item.category] || item.category}</span>
        <div class="menu-card-name">${item.name}</div>
        <p class="menu-card-desc">${item.desc}</p>
        ${vegIndicator}
      </div>
      <div class="menu-card-footer">
        <span class="menu-card-price">₹${item.price}</span>
        <button class="add-to-cart-btn" id="addBtn-${item.id}" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.category}', ${item.id})">
          + Add
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  // Trigger fade-in
  setTimeout(() => {
    document.querySelectorAll('.menu-card.fade-in').forEach(card => {
      card.classList.add('visible');
    });
  }, 100);
}

// ============================================================
// FILTER MENU
// ============================================================
function filterMenu(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(filter);
}

// ============================================================
// CART OPERATIONS
// ============================================================
function addToCart(name, price, category, id) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    const item = menuItems.find(i => i.id === id);
    cart.push({
      name, price, category, id,
      qty: 1,
      emoji: item ? item.emoji : '🍽️',
      img:   item ? item.img   : ''
    });
  }

  updateCartUI();
  showToast(`✅ ${name} added to cart!`);

  // Animate add button
  const btn = document.getElementById(`addBtn-${id}`);
  if (btn) {
    btn.classList.add('added');
    btn.textContent = '✓ Added';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = '+ Add';
    }, 1500);
  }

  // Show floating button
  const floatBtn = document.getElementById('floatingOrderBtn');
  if (floatBtn && cart.length > 0) {
    floatBtn.classList.add('show');
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const count    = cart.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const gst      = Math.round(subtotal * 0.05);
  const total    = subtotal + gst;

  document.getElementById('cartCount').textContent = count;

  const cartItemsContainer = document.getElementById('cartItems');
  const cartFooter         = document.getElementById('cartFooter');

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:0.75rem;color:var(--text-muted);text-align:center;">
        <span style="font-size:3rem;">🛍️</span>
        <p style="font-size:1rem;font-weight:500;">Your cart is empty</p>
        <small style="font-size:0.82rem;">Add items from the menu to get started!</small>
      </div>`;
    cartFooter.style.display = 'none';
    document.getElementById('floatingOrderBtn').classList.remove('show');
    return;
  }

  cartFooter.style.display = 'block';

  let html = '';
  cart.forEach((item, index) => {
    const imgHtml = item.img
      ? `<img src="${item.img}" alt="${item.name}" style="width:44px;height:44px;object-fit:cover;border-radius:8px;flex-shrink:0;" onerror="this.style.display='none'">`
      : `<span style="font-size:2rem;">${item.emoji}</span>`;

    html += `
      <div class="cart-item">
        ${imgHtml}
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${index}, +1)">+</button>
        </div>
      </div>`;
  });
  cartItemsContainer.innerHTML = html;

  document.getElementById('cartSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('cartGST').textContent      = `₹${gst}`;
  document.getElementById('cartTotal').textContent    = `₹${total}`;
}

function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  overlay.classList.toggle('open');
  sidebar.classList.toggle('open');
}

// ============================================================
// ORDER MODAL
// ============================================================
function openOrderModal() {
  if (cart.length === 0) {
    showToast('🛒 Please add items to your cart first!');
    return;
  }
  document.getElementById('orderModalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  showStep(1);
}

function closeOrderModal(e) {
  if (e.target === document.getElementById('orderModalOverlay')) {
    closeOrderModalDirect();
  }
}

function closeOrderModalDirect() {
  document.getElementById('orderModalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function showStep(n) {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`step${i}`);
    if (el) el.style.display = (i === n) ? 'block' : 'none';
  }
}

// Address field toggle
document.addEventListener('DOMContentLoaded', () => {
  const orderTypeSelect = document.getElementById('orderType');
  if (orderTypeSelect) {
    orderTypeSelect.addEventListener('change', function () {
      const addrGroup = document.getElementById('addressGroup');
      addrGroup.style.display = this.value === 'delivery' ? 'block' : 'none';
    });
  }
  renderMenu();
  setupScrollEffects();
  setupNavScroll();
});

function goToStep2() {
  const name    = document.getElementById('orderName').value.trim();
  const phone   = document.getElementById('orderPhone').value.trim();
  const type    = document.getElementById('orderType').value;
  const address = document.getElementById('orderAddress').value.trim();

  if (!name)  { showToast('⚠️ Please enter your name.'); return; }
  if (!phone) { showToast('⚠️ Please enter your phone number.'); return; }
  if (!type)  { showToast('⚠️ Please select order type.'); return; }
  if (type === 'delivery' && !address) { showToast('⚠️ Please enter delivery address.'); return; }
  if (cart.length === 0) { showToast('🛒 Your cart is empty!'); return; }

  orderDetails = { name, phone, type, address,
    notes: document.getElementById('orderNotes').value.trim()
  };

  // Populate summary
  const list     = document.getElementById('orderSummaryList');
  list.innerHTML = '';
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const gst      = Math.round(subtotal * 0.05);
  const total    = subtotal + gst;

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'order-summary-item';
    el.innerHTML = `
      <span class="order-summary-item-name">${item.emoji} ${item.name}</span>
      <span class="order-summary-item-qty">× ${item.qty}</span>
      <span class="order-summary-item-price">₹${item.price * item.qty}</span>
    `;
    list.appendChild(el);
  });

  document.getElementById('modalSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('modalGST').textContent      = `₹${gst}`;
  document.getElementById('modalTotal').textContent    = `₹${total}`;

  showStep(2);
}

function goBackToStep1() { showStep(1); }

function proceedToOrder() {
  if (cart.length === 0) {
    showToast('🛒 Please add items to your cart first!');
    return;
  }
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartSidebar').classList.remove('open');
  openOrderModal();
}

function confirmOrder() {
  const payment = document.getElementById('paymentMode').value;

  // Generate order ID
  const orderId = 'HNB-' + Date.now().toString().slice(-6) + '-' + Math.floor(Math.random() * 900 + 100);

  // Populate confirmation screen
  document.getElementById('confirmName').textContent  = orderDetails.name;
  document.getElementById('confirmPhone').textContent = orderDetails.phone;
  document.getElementById('orderId').textContent      = orderId;

  const etaMap = {
    'dine-in':  '20–30 minutes',
    'takeaway': '15–25 minutes',
    'delivery': '35–50 minutes'
  };
  document.getElementById('etaTime').textContent = etaMap[orderDetails.type] || '30–45 minutes';

  // Build order message text
  const orderMessage = buildOrderMessage(orderId, payment);

  // Show receipt on screen (HTML-safe)
  const escapedMsg = orderMessage
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');

  document.getElementById('orderMessageBlock').innerHTML = `
    <div class="order-message-title">📋 Your Order Receipt</div>
    <div class="order-message-text">${escapedMsg}</div>
  `;

  showStep(3);

  // ============================================================
  // 📲 SEND SMS NOTIFICATION to restaurant (7395881571)
  // ============================================================
  sendSMSNotification(orderMessage);
}

// ============================================================
// 📲 SMS NOTIFICATION
// ============================================================
function sendSMSNotification(message) {
  const encodedMsg = encodeURIComponent(message);
  const smsUrl = `sms:${SMS_NUMBER}?body=${encodedMsg}`;

  // Open SMS client
  window.open(smsUrl, '_self');

  showToast('📲 Opening SMS app to send order!');
}

// ============================================================
// BUILD ORDER MESSAGE (IMPORTANT FEATURE)
// ============================================================
function buildOrderMessage(orderId, payment) {
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const gst      = Math.round(subtotal * 0.05);
  const total    = subtotal + gst;

  const typeLabels = {
    'dine-in':  '🍽️ Dine In',
    'takeaway': '🛍️ Takeaway',
    'delivery': '🚚 Home Delivery'
  };

  const payLabels = {
    'cash': '💵 Cash',
    'upi':  '📱 UPI',
    'card': '💳 Card'
  };

  const now     = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const sep = '─'.repeat(34);

  const itemLines = cart.map(item =>
    `${item.emoji} ${item.name} x${item.qty}  =  ₹${item.price * item.qty}`
  ).join('\n');

  let msg =
`🏨 *HOTEL NEW BORN*
_Authentic South Indian Cuisine_
${sep}
📋 *Order ID:* ${orderId}
📅 *Date:* ${dateStr} at ${timeStr}
${sep}
👤 *Customer:* ${orderDetails.name}
📞 *Phone:* ${orderDetails.phone}
🛒 *Type:* ${typeLabels[orderDetails.type] || orderDetails.type}`;

  if (orderDetails.type === 'delivery' && orderDetails.address) {
    msg += `\n📍 *Address:* ${orderDetails.address}`;
  }
  if (orderDetails.notes) {
    msg += `\n📝 *Notes:* ${orderDetails.notes}`;
  }

  msg +=
`
${sep}
*ITEMS ORDERED:*
${sep}
${itemLines}
${sep}
💰 Subtotal : ₹${subtotal}
🏛️ GST (5%) : ₹${gst}
${sep}
💳 *TOTAL   : ₹${total}*
${sep}
💳 *Payment:* ${payLabels[payment] || payment}
${sep}
✅ *Status: CONFIRMED*

Thank you for dining with us! 🙏
Enjoy your meal – Hotel New Born ❤️`;

  return msg;
}

function resetOrder() {
  cart          = [];
  orderDetails  = {};
  updateCartUI();
  const fields = ['orderName', 'orderPhone', 'orderType', 'orderAddress', 'orderNotes'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const addrGroup = document.getElementById('addressGroup');
  if (addrGroup) addrGroup.style.display = 'none';
  document.getElementById('floatingOrderBtn').classList.remove('show');
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`step${i}`);
    if (el) el.style.display = (i === 1) ? 'block' : 'none';
  }
}

// ============================================================
// CONTACT FORM
// ============================================================
function submitContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const phone = document.getElementById('contactPhone').value.trim();
  const msgText = document.getElementById('contactMsg').value.trim();
  
  const message = `*New Contact Message*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Message:* ${msgText}`;
  const encodedMsg = encodeURIComponent(message);
  const smsUrl = `sms:${SMS_NUMBER}?body=${encodedMsg}`;
  
  window.open(smsUrl, '_self');
  
  showToast(`✉️ Thank you ${name}! We'll get back to you soon.`);
  e.target.reset();
}

// ============================================================
// TOAST
// ============================================================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================================
// SCROLL EFFECTS
// ============================================================
function setupScrollEffects() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

function setupNavScroll() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    const sections = ['home', 'menu', 'about', 'contact'];
    let current = 'home';
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - 150) current = id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  // Re-scan for fade-in cards after filter redraws
  const menuGrid = document.getElementById('menuGrid');
  if (menuGrid) {
    const observer = new MutationObserver(() => {
      document.querySelectorAll('.menu-card.fade-in:not(.visible)').forEach(card => {
        if (card.getBoundingClientRect().top < window.innerHeight) {
          card.classList.add('visible');
        }
      });
    });
    observer.observe(menuGrid, { childList: true });
  }
}

function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Smooth scroll for anchor links
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('navLinks').classList.remove('open');
    }
  }
});
