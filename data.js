/*
  data.js
  Central file for UmbraShop — all product info, cart, and wishlist logic lives here.
  Every HTML page loads this file so changes here affect the whole site.
*/


// ─────────────────────────────────────────────
//  PRODUCTS
//  To add a product: copy one block, change the values, give it the next id number.
//  image: filename in quotes (file must be in the same folder as the HTML pages).
//         Set image to null if there is no photo — the colour gradient shows instead.
// ─────────────────────────────────────────────

var products = [
  {
    id: 0,
    name:     "Handwoven Zulu Storage Basket",
    artisan:  "Nandi Dlamini",
    location: "KwaZulu-Natal",
    price:    220,
    oldPrice: 280,
    category: "baskets",
    image:   "Handwoven Zulu Storage Basket.jfif",
    fallback: "🧺",
    color:    "#D8F3DC, #B7E4C7",
    badge:    "Best Seller",
    stars:    5,
    desc: "Beautifully handwoven using traditional Zulu techniques passed down for generations. Made from ilala palm and natural dyes. Each basket is unique, taking 3-4 days to complete. Ideal for home storage or as a decorative piece.",
    impact: "Nandi's cooperative employs 12 women in her township. Your purchase directly funds school fees and food for their families."
  },
  {
    id: 1,
    name:     "Ndebele Geometric Beaded Necklace",
    artisan:  "Mama Mahlangu",
    location: "Mpumalanga",
    price:    380,
    oldPrice: null,
    category: "jewellery",
    image:    "Ndebele Necklace.webp",
    fallback: "📿",
    color:    "#FDE68A, #F6AD55",
    badge:    "New",
    stars:    5,
    desc: "Bold, vibrant beadwork in authentic Ndebele geometric patterns. Handcrafted using Czech glass beads and traditional threading techniques. Worn at ceremonies and celebrations, each piece carries cultural significance.",
    impact: "Mama Mahlangu teaches beadwork to young girls in her community, preserving a cultural art form while creating income opportunities."
  },
  {
    id: 2,
    name:     "Ndebele Hand-Painted Ceramic Pot",
    artisan:  "Thabo Mokoena",
    location: "Soweto, Gauteng",
    price:    450,
    oldPrice: 520,
    category: "pottery",
    image:    "Ndebele Hand-Painted Ceramic Pot.jfif",
    fallback: "🏺",
    color:    "#FEF3C7, #FDE68A",
    badge:    "Artisan Pick",
    stars:    4,
    desc: "Contemporary ceramic pot featuring traditional Ndebele geometric patterns painted by hand. Food safe, kiln-fired stoneware. Each piece is one-of-a-kind. Perfect as a statement piece or functional vase.",
    impact: "Thabo runs free weekend pottery classes for at-risk youth in Soweto, diverting young people from crime through creative expression."
  },
  {
    id: 3,
    name:     "Shweshwe Wrap Dress",
    artisan:  "Ayanda Khumalo",
    location: "Cape Town, Western Cape",
    price:    680,
    oldPrice: null,
    category: "textiles",
    image:    "Shweshwe Wrap Dress.webp",
    fallback: "👗",
    color:    "#E0E7FF, #C7D2FE",
    badge:    "Trending",
    stars:    5,
    desc: "Stunning contemporary dress crafted from authentic South African Shweshwe fabric. Each garment is hand-cut and sewn, combining traditional fabric with modern silhouettes. Available in multiple Shweshwe print variations.",
    impact: "Ayanda employs 2 local seamstresses full-time and sources all fabric from local SA manufacturers, keeping money in the community."
  },
  {
    id: 4,
    name:     "Rooibos & Fynbos Herbal Tea Collection",
    artisan:  "The Berg Co-op",
    location: "Cederberg, Western Cape",
    price:    145,
    oldPrice: 175,
    category: "food",
    image:    "Rooibos & Fynbos Herbal Tea Collection.jfif",
    fallback: "🍵",
    color:    "#FEE2E2, #FECACA",
    badge:    "Eco",
    stars:    5,
    desc: "A curated collection of 6 organic herbal teas sourced from the Cederberg mountains. Includes pure rooibos, honeybush, buchu, and fynbos blends. Hand-harvested, sun-dried, and packed in biodegradable sachets.",
    impact: "The Berg Co-op is a worker-owned collective of 8 rural foragers. 100% of profits are distributed equally among members."
  },
  {
    id: 5,
    name:     "Wire & Bead Township Art Sculpture",
    artisan:  "Sipho Ndlovu",
    location: "Limpopo",
    price:    320,
    oldPrice: null,
    category: "art",
    image:    "Wire & Bead Township Art Sculpture.jpg",
    fallback: "🗿",
    color:    "#D1FAE5, #A7F3D0",
    badge:    "Handmade",
    stars:    4,
    desc: "Intricate wire sculptures depicting scenes of everyday township life. Made entirely from recycled wire and colourful beads. Each sculpture takes 1-2 weeks to complete and tells a unique story.",
    impact: "Sipho sources all wire from local recycling programmes, contributing to waste reduction while creating income for his family."
  },
  {
    id: 6,
    name:     "Organic Cape Fynbos Honey (500g)",
    artisan:  "Sipho Ndlovu",
    location: "Limpopo",
    price:    195,
    oldPrice: 220,
    category: "food",
    image:    "Organic Cape Fynbos Honey (500g).webp",
    fallback: "🍯",
    color:    "#FEF9C3, #FEF08A",
    badge:    "Organic",
    stars:    5,
    desc: "Raw, unfiltered honey harvested from hives in pristine indigenous fynbos regions. Rich in antioxidants with a distinctive floral flavour unique to the Cape's fynbos biome. No additives, no heating.",
    impact: "Sipho trains unemployed youth in sustainable beekeeping, creating pathways to income for over 20 young people annually."
  },
  {
    id: 7,
    name:     "Xhosa Beaded Leather Bag",
    artisan:  "Nomsa Tshezi",
    location: "Eastern Cape",
    price:    580,
    oldPrice: 650,
    category: "textiles",
    image:    "Xhosa Beaded Leather Bag.jfif",
    fallback: "👜",
    color:    "#FCE7F3, #FBCFE8",
    badge:    "Premium",
    stars:    5,
    desc: "Premium leather crossbody bag hand-decorated with intricate Xhosa beadwork patterns. Genuine leather with a beaded front panel. Months of skilled craftsmanship in every piece. Brass hardware and adjustable strap.",
    impact: "Nomsa trained as a leather worker to provide for her family after her husband's passing. Her bags now sell in 3 countries."
  }
];


// ─────────────────────────────────────────────
//  PRODUCT IMAGE HELPER
//  Returns an <img> if the product has a photo, or the fallback emoji if not.
// ─────────────────────────────────────────────

function productImageHTML(p) {
  if (p.image) {
    return '<img src="' + p.image + '" alt="' + p.name + '" class="product-photo">';
  }
  return '<span class="product-emoji">' + p.fallback + '</span>';
}


// ─────────────────────────────────────────────
//  PRODUCT CARD
//  Builds the HTML block for one product card.
//  Used on the homepage, shop page, and wishlist page.
// ─────────────────────────────────────────────

function productCardHTML(p) {
  var wishlist   = getWishlist();
  var isSaved    = wishlist.indexOf(p.id) > -1;
  var starsFull  = '★'.repeat(p.stars);
  var starsEmpty = '☆'.repeat(5 - p.stars);
  var salePriceHTML = p.oldPrice ? '<span class="price-old">R' + p.oldPrice + '</span>' : '';
  var badgeHTML     = p.badge    ? '<div class="product-badge">' + p.badge + '</div>'   : '';
  var heartIcon     = isSaved    ? '❤️' : '🤍';
  var heartClass    = isSaved    ? 'wishlist-btn active' : 'wishlist-btn';
  var thumbBg       = 'background: linear-gradient(135deg, ' + p.color + ')';

  return (
    '<div class="product-card">' +
      '<div class="product-img" style="' + thumbBg + '" onclick="window.location=\'product.html?id=' + p.id + '\'">' +
        productImageHTML(p) +
        badgeHTML +
        '<button class="' + heartClass + '" data-id="' + p.id + '" onclick="toggleWishlist(event,' + p.id + ')">' +
          heartIcon +
        '</button>' +
      '</div>' +
      '<div class="product-body">' +
        '<div class="artisan-tag">👤 ' + p.artisan + '</div>' +
        '<div class="stars">' + starsFull + starsEmpty + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-desc">' + p.desc.substring(0, 90) + '...</div>' +
        '<div class="product-footer">' +
          '<div><span class="price">R' + p.price + '</span>' + salePriceHTML + '</div>' +
          '<button class="btn-add" onclick="addToCart(' + p.id + ')">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}


// ─────────────────────────────────────────────
//  CART
//  Saved in sessionStorage — clears when the browser tab is closed.
// ─────────────────────────────────────────────

function getCart() {
  var stored = sessionStorage.getItem('umbra_cart');
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  sessionStorage.setItem('umbra_cart', JSON.stringify(cart));
}

function addToCart(id) {
  var cart    = getCart();
  var product = null;
  var i;

  for (i = 0; i < products.length; i++) {
    if (products[i].id === id) { product = products[i]; break; }
  }
  if (!product) return;

  var existing = null;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === id) { existing = cart[i]; break; }
  }

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, artisan: product.artisan,
                price: product.price, image: product.image, fallback: product.fallback, qty: 1 });
  }

  saveCart(cart);
  updateCartBadge();
  showToast('🛒 "' + product.name.substring(0, 28) + '..." added to cart!');
}

function removeFromCart(id) {
  var cart = getCart();
  var updated = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) updated.push(cart[i]);
  }
  saveCart(updated);
  renderCartSidebar();
  updateCartBadge();
}

function changeQty(id, delta) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += delta;
      if (cart[i].qty <= 0) cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
  renderCartSidebar();
  updateCartBadge();
}

function updateCartBadge() {
  var badge = document.getElementById('cartBadge');
  if (!badge) return;
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) count += cart[i].qty;
  badge.textContent = count;
}


// ─────────────────────────────────────────────
//  WISHLIST
//  Saved in localStorage — stays even after the browser is closed.
//  Stores an array of product IDs e.g. [1, 4, 7]
// ─────────────────────────────────────────────

function getWishlist() {
  var stored = localStorage.getItem('umbra_wishlist');
  return stored ? JSON.parse(stored) : [];
}

function saveWishlist(wl) {
  localStorage.setItem('umbra_wishlist', JSON.stringify(wl));
}

function toggleWishlist(event, id) {
  if (event) event.stopPropagation(); // prevent clicking through to the product page

  var wl  = getWishlist();
  var idx = wl.indexOf(id);

  if (idx > -1) {
    wl.splice(idx, 1); // already saved — remove it
  } else {
    wl.push(id);       // not saved yet — add it
    showToast('❤️ Added to wishlist!');
  }

  saveWishlist(wl);
  updateWishlistDot();

  // Update all heart buttons on the current page for this product
  var nowSaved = wl.indexOf(id) > -1;
  var buttons  = document.querySelectorAll('.wishlist-btn[data-id="' + id + '"]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].textContent = nowSaved ? '❤️' : '🤍';
    if (nowSaved) { buttons[i].classList.add('active');    }
    else          { buttons[i].classList.remove('active'); }
  }
}

function updateWishlistDot() {
  var dot = document.getElementById('wishlistDot');
  if (!dot) return;
  dot.style.display = getWishlist().length > 0 ? 'inline-block' : 'none';
}


// ─────────────────────────────────────────────
//  CART SIDEBAR
//  Redraws the slide-out cart. Called whenever the cart changes.
// ─────────────────────────────────────────────

function renderCartSidebar() {
  var cart     = getCart();
  var itemsEl  = document.getElementById('cartItems');
  var footerEl = document.getElementById('cartFooter');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML =
      '<div class="cart-empty">' +
        '<div class="empty-icon">🛍️</div>' +
        '<p>Your cart is empty.<br>Discover amazing artisan products!</p>' +
      '</div>';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  var html  = '';
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item      = cart[i];
    var lineTotal = item.price * item.qty;
    total += lineTotal;

    var thumbHTML = item.image
      ? '<img src="' + item.image + '" alt="' + item.name + '" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">'
      : item.fallback;

    html +=
      '<div class="cart-item">' +
        '<div class="cart-item-img">' + thumbHTML + '</div>' +
        '<div class="cart-item-info">' +
          '<h4>' + item.name + '</h4>' +
          '<p>by ' + item.artisan + '</p>' +
          '<div class="cart-item-qty">' +
            '<button class="qty-btn" onclick="changeQty(' + item.id + ', -1)">−</button>' +
            '<span>' + item.qty + '</span>' +
            '<button class="qty-btn" onclick="changeQty(' + item.id + ', 1)">+</button>' +
            '<button onclick="removeFromCart(' + item.id + ')" ' +
              'style="margin-left:auto;background:none;border:none;cursor:pointer;color:#A0AEC0;font-size:0.9rem">' +
              'Remove' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item-price">R' + lineTotal + '</div>' +
      '</div>';
  }

  itemsEl.innerHTML = html;

  if (footerEl) {
    footerEl.style.display = 'block';
    document.getElementById('cartTotal').textContent = 'R' + total.toFixed(2);
  }
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  renderCartSidebar();
}


// ─────────────────────────────────────────────
//  TOAST NOTIFICATION
//  Shows a quick message at the bottom-right for about 3 seconds.
// ─────────────────────────────────────────────

function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2800);
}


// ─────────────────────────────────────────────
//  PAGE LOAD — runs on every page automatically
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  updateCartBadge();
  updateWishlistDot();
  renderCartSidebar();
});


// ─────────────────────────────────────────────
//  ORDERS (saved in localStorage so the confirmation and Track Order pages can find them)
// ─────────────────────────────────────────────
function getOrders() {
  try { return JSON.parse(localStorage.getItem('umbra_orders')) || []; } catch (e) { return []; }
}
function saveOrder(order) {
  var all = getOrders(); all.push(order);
  localStorage.setItem('umbra_orders', JSON.stringify(all));
}
function findOrder(id) {
  var all = getOrders();
  for (var i = 0; i < all.length; i++) { if (all[i].id === id) return all[i]; }
  return null;
}
function newOrderId() {
  return 'UMB-' + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
}
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, function(c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// ─────────────────────────────────────────────
//  NAV SEARCH ON PAGES WITHOUT A PRODUCT GRID
//  index.html and shop.html define their own handleSearch (it overrides this empty one).
//  On every other page, pressing Enter sends the visitor to shop.html?q=...
// ─────────────────────────────────────────────
function handleSearch(val) { /* overridden by pages that have a product grid */ }

document.addEventListener('DOMContentLoaded', function() {
  var box = document.getElementById('searchInput');
  var hasGrid = document.getElementById('productsGrid');
  if (box && !hasGrid) {
    box.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && box.value.trim()) {
        window.location = 'shop.html?q=' + encodeURIComponent(box.value.trim());
      }
    });
  }
});
