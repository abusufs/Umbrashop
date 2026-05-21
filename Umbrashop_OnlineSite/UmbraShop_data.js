/* ============================================================
   data.js — Shared product data, cart, wishlist, and utilities
   Used by ALL pages. Edit products here to update the whole site.
   ============================================================ */

// ---------------------------------------------------------------
// PRODUCT DATA — Edit name, price, description, artisan etc. here
// ---------------------------------------------------------------
const products = [
  {
    id: 0,
    name: "Handwoven Zulu Storage Basket",
    artisan: "Nandi Dlamini",
    location: "KwaZulu-Natal",
    price: 220,
    oldPrice: 280,
    category: "baskets",
    icon: "🧺",
    color: "#D8F3DC, #B7E4C7",
    badge: "Best Seller",
    stars: 5,
    desc: "Beautifully handwoven using traditional Zulu techniques passed down for generations. Made from ilala palm and natural dyes. Each basket is unique, taking 3–4 days to complete. Ideal for home storage or as a stunning decorative piece.",
    impact: "Nandi's cooperative employs 12 women in her township. Your purchase directly funds school fees and food for their families."
  },
  {
    id: 1,
    name: "Ndebele Geometric Beaded Necklace",
    artisan: "Mama Mahlangu",
    location: "Mpumalanga",
    price: 380,
    oldPrice: null,
    category: "jewellery",
    icon: "📿",
    color: "#FDE68A, #F6AD55",
    badge: "New",
    stars: 5,
    desc: "Bold, vibrant beadwork in authentic Ndebele geometric patterns. Handcrafted using Czech glass beads and traditional threading techniques. Worn at ceremonies and celebrations, each piece carries cultural significance.",
    impact: "Mama Mahlangu teaches beadwork to young girls in her community, preserving a cultural art form while creating income opportunities."
  },
  {
    id: 2,
    name: "Ndebele Hand-Painted Ceramic Pot",
    artisan: "Thabo Mokoena",
    location: "Soweto, Gauteng",
    price: 450,
    oldPrice: 520,
    category: "pottery",
    icon: "🏺",
    color: "#FEF3C7, #FDE68A",
    badge: "Artisan Pick",
    stars: 4,
    desc: "Contemporary ceramic pot featuring traditional Ndebele geometric patterns painted by hand. Food safe, kiln-fired stoneware. Each piece is one-of-a-kind. Perfect as a statement piece or functional vase.",
    impact: "Thabo runs free weekend pottery classes for at-risk youth in Soweto, diverting young people from crime through creative expression."
  },
  {
    id: 3,
    name: "Shweshwe Wrap Dress",
    artisan: "Ayanda Khumalo",
    location: "Cape Town, Western Cape",
    price: 680,
    oldPrice: null,
    category: "textiles",
    icon: "👗",
    color: "#E0E7FF, #C7D2FE",
    badge: "Trending",
    stars: 5,
    desc: "Stunning contemporary dress crafted from authentic South African Shweshwe fabric. Each garment is hand-cut and sewn, combining traditional fabric with modern silhouettes. Available in multiple Shweshwe print variations.",
    impact: "Ayanda employs 2 local seamstresses full-time and sources all fabric from local SA manufacturers, keeping money in the community."
  },
  {
    id: 4,
    name: "Rooibos & Fynbos Herbal Tea Collection",
    artisan: "The Berg Co-op",
    location: "Cederberg, Western Cape",
    price: 145,
    oldPrice: 175,
    category: "food",
    icon: "🍵",
    color: "#FEE2E2, #FECACA",
    badge: "Eco",
    stars: 5,
    desc: "A curated collection of 6 organic herbal teas sourced from the Cederberg mountains. Includes pure rooibos, honeybush, buchu, and fynbos blends. Hand-harvested, sun-dried, and packed in biodegradable sachets.",
    impact: "The Berg Co-op is a worker-owned collective of 8 rural foragers. 100% of profits are distributed equally among members."
  },
  {
    id: 5,
    name: "Wire & Bead Township Art Sculpture",
    artisan: "Sipho Ndlovu",
    location: "Limpopo",
    price: 320,
    oldPrice: null,
    category: "art",
    icon: "🗿",
    color: "#D1FAE5, #A7F3D0",
    badge: "Handmade",
    stars: 4,
    desc: "Intricate wire sculptures depicting scenes of everyday township life. Made entirely from recycled wire and colourful beads. Each sculpture takes 1–2 weeks to complete and tells a unique story.",
    impact: "Sipho sources all wire from local recycling programmes, contributing to waste reduction while creating income for his family."
  },
  {
    id: 6,
    name: "Organic Cape Fynbos Honey (500g)",
    artisan: "Sipho Ndlovu",
    location: "Limpopo",
    price: 195,
    oldPrice: 220,
    category: "food",
    icon: "🍯",
    color: "#FEF9C3, #FEF08A",
    badge: "Organic",
    stars: 5,
    desc: "Raw, unfiltered honey harvested from hives in pristine indigenous fynbos regions. Rich in antioxidants with a distinctive floral flavour unique to the Cape's fynbos biome. No additives, no heating.",
    impact: "Sipho trains unemployed youth in sustainable beekeeping, creating pathways to income for over 20 young people annually."
  },
  {
    id: 7,
    name: "Xhosa Beaded Leather Bag",
    artisan: "Nomsa Tshezi",
    location: "Eastern Cape",
    price: 580,
    oldPrice: 650,
    category: "textiles",
    icon: "👜",
    color: "#FCE7F3, #FBCFE8",
    badge: "Premium",
    stars: 5,
    desc: "Premium leather crossbody bag hand-decorated with intricate Xhosa beadwork patterns. Genuine leather with a beaded front panel — months of skilled craftsmanship in every piece. Brass hardware and adjustable strap.",
    impact: "Nomsa trained as a leather worker to provide for her family after her husband's passing. Her bags now sell in 3 countries."
  },
];

// ---------------------------------------------------------------
// CART — stored in sessionStorage so it persists across pages
// ---------------------------------------------------------------
function getCart() {
  return JSON.parse(sessionStorage.getItem('umbra_cart') || '[]');
}
function saveCart(cart) {
  sessionStorage.setItem('umbra_cart', JSON.stringify(cart));
}
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    const p = products.find(p => p.id === id);
    cart.push({ id: p.id, name: p.name, artisan: p.artisan, price: p.price, icon: p.icon, qty: 1 });
  }
  saveCart(cart);
  updateCartBadge();
  showToast(`🛒 "${products.find(p=>p.id===id).name.substring(0,28)}..." added!`);
}
function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
  renderCartSidebar();
  updateCartBadge();
}
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) { saveCart(cart.filter(i => i.id !== id)); }
    else { saveCart(cart); }
  }
  renderCartSidebar();
  updateCartBadge();
}
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = getCart().reduce((s, i) => s + i.qty, 0);
}

// ---------------------------------------------------------------
// WISHLIST — stored in localStorage so it persists between sessions
// ---------------------------------------------------------------
function getWishlist() {
  return JSON.parse(localStorage.getItem('umbra_wishlist') || '[]');
}
function saveWishlist(wl) {
  localStorage.setItem('umbra_wishlist', JSON.stringify(wl));
}
function toggleWishlist(e, id) {
  if (e) e.stopPropagation();
  const wl = getWishlist();
  const idx = wl.indexOf(id);
  if (idx > -1) {
    wl.splice(idx, 1);
  } else {
    wl.push(id);
    showToast('❤️ Added to wishlist!');
  }
  saveWishlist(wl);
  updateWishlistDot();
  // refresh wishlist heart buttons on current page
  document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
    btn.textContent = wl.includes(id) ? '❤️' : '🤍';
    btn.classList.toggle('active', wl.includes(id));
  });
}
function updateWishlistDot() {
  const dot = document.getElementById('wishlistDot');
  if (dot) dot.style.display = getWishlist().length > 0 ? 'inline-block' : 'none';
}

// ---------------------------------------------------------------
// PRODUCT CARD HTML — reused on index.html, shop.html, wishlist.html
// ---------------------------------------------------------------
function productCardHTML(p) {
  const wl = getWishlist();
  const stars = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);
  const wishlisted = wl.includes(p.id);
  return `
    <div class="product-card">
      <div class="product-img" style="background:linear-gradient(135deg,${p.color})"
           onclick="window.location='product.html?id=${p.id}'">
        <span>${p.icon}</span>
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <button class="wishlist-btn ${wishlisted ? 'active' : ''}"
                data-id="${p.id}"
                onclick="toggleWishlist(event,${p.id})">
          ${wishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-body">
        <div class="artisan-tag">👤 ${p.artisan}</div>
        <div class="stars">${stars}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc.substring(0, 90)}...</div>
        <div class="product-footer">
          <div>
            <span class="price">R${p.price}</span>
            ${p.oldPrice ? `<span class="price-old">R${p.oldPrice}</span>` : ''}
          </div>
          <button class="btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

// ---------------------------------------------------------------
// CART SIDEBAR RENDER — called by every page that includes nav.html
// ---------------------------------------------------------------
function renderCartSidebar() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛍️</div>
        <p>Your cart is empty.<br/>Discover amazing artisan products!</p>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(i => `
      <div class="cart-item">
        <div class="cart-item-img">${i.icon}</div>
        <div class="cart-item-info">
          <h4>${i.name}</h4>
          <p>by ${i.artisan}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
            <span>${i.qty}</span>
            <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
            <button onclick="removeFromCart(${i.id})"
              style="margin-left:auto;background:none;border:none;cursor:pointer;color:#A0AEC0;font-size:0.9rem">
              Remove
            </button>
          </div>
        </div>
        <div class="cart-item-price">R${i.price * i.qty}</div>
      </div>`).join('');
    if (footerEl) {
      footerEl.style.display = 'block';
      document.getElementById('cartTotal').textContent = `R${total.toFixed(2)}`;
    }
  }
}

// ---------------------------------------------------------------
// CART SIDEBAR TOGGLE
// ---------------------------------------------------------------
function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  renderCartSidebar();
}

// ---------------------------------------------------------------
// TOAST NOTIFICATION
// ---------------------------------------------------------------
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ---------------------------------------------------------------
// INIT — run on every page load
// ---------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistDot();
  renderCartSidebar();
});
