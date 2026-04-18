/* ============================================================
   DarkBite – Street Minimalist
   script.js
   ============================================================ */

'use strict';

/* =====================================================================
   1. DATA – Product Database
   ===================================================================== */

const products = [
  {
    id: 1,
    name: 'Nasi Goreng Spesial',
    category: 'main-course',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80',
    desc: 'Nasi goreng bumbu rempah, telur mata sapi, ayam crispy.'
  },
  {
    id: 2,
    name: 'Rendang Daging Premium',
    category: 'main-course',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80',
    desc: 'Slow-cooked dengan santan dan 40+ rempah khas Padang.'
  },
  {
    id: 3,
    name: 'Mie Goreng Seafood',
    category: 'main-course',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    desc: 'Mie telur dengan udang, cumi, dan saus pedas manis chef.'
  },
  {
    id: 4,
    name: 'Ayam Bakar Kecap',
    category: 'main-course',
    price: 48000,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=80',
    desc: 'Ayam kampung dibakar dengan bumbu kecap dan rempah aromatik.'
  },
  {
    id: 5,
    name: 'Es Teh Premium',
    category: 'drinks',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
    desc: 'Teh single origin diseduh dingin dengan es batu dan madu.'
  },
  {
    id: 6,
    name: 'Matcha Latte',
    category: 'drinks',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80',
    desc: 'Matcha Uji grade premium dengan susu oat dan foam lembut.'
  },
  {
    id: 7,
    name: 'Jus Alpukat Kocok',
    category: 'drinks',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80',
    desc: 'Alpukat mentega dikocok dengan susu full cream dan gula aren.'
  },
  {
    id: 8,
    name: 'Kopi Susu Gula Aren',
    category: 'drinks',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    desc: 'Espresso double shot dengan susu segar dan gula aren Flores.'
  },
  {
    id: 9,
    name: 'Lava Cake Cokelat',
    category: 'dessert',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80',
    desc: 'Kue cokelat panas dengan inti molten lava dan es krim vanilla.'
  },
  {
    id: 10,
    name: 'Es Krim Artisan',
    category: 'dessert',
    price: 30000,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',
    desc: 'Es krim homemade: matcha, cokelat belgia, strawberry, topping premium.'
  },
  {
    id: 11,
    name: 'Tiramisu Klasik',
    category: 'dessert',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
    desc: 'Mascarpone segar + espresso cold brew pilihan.'
  },
  {
    id: 12,
    name: 'Pancake Stack Maple',
    category: 'dessert',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&q=80',
    desc: 'Tumpukan pancake tebal dengan sirup maple asli dan buah segar.'
  }
];

/* =====================================================================
   2. STATE
   ===================================================================== */

/** @type {Array<{id:number, name:string, price:number, image:string, qty:number}>} */
let cart = [];

/** @type {string} */
let activeFilter = 'all';

/** @type {ReturnType<typeof setTimeout>|null} */
let toastTimeout = null;

/* =====================================================================
   3. UTILS
   ===================================================================== */

/**
 * Format angka ke Rupiah.
 * @param {number} n
 * @returns {string}
 */
const formatRupiah = (n) =>
  'Rp ' + n.toLocaleString('id-ID');

/**
 * Tampilkan toast notification.
 * @param {string} msg
 * @param {string} [icon='✅']
 */
function showToast(msg, icon = '✅') {
  const el = document.getElementById('toast');
  el.textContent = `${icon} ${msg}`;
  if (toastTimeout) clearTimeout(toastTimeout);
  el.classList.add('show');
  toastTimeout = setTimeout(() => el.classList.remove('show'), 3000);
}

/* =====================================================================
   4. CART SYSTEM
   ===================================================================== */

/**
 * Tambah produk ke keranjang.
 * @param {number} productId
 * @param {HTMLElement} btnEl
 */
function addToCart(productId, btnEl) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }

  renderCart();
  updateCartBadge();
  animateAddButton(btnEl);
  animateCartIcon();
  showToast(`${product.name} ditambahkan!`, '🛒');
}

/**
 * Hapus item dari keranjang.
 * @param {number} productId
 */
function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  renderCart();
  updateCartBadge();
  showToast('Item dihapus.', '🗑️');
}

/**
 * Update qty item.
 * @param {number} productId
 * @param {'inc'|'dec'} action
 */
function updateQuantity(productId, action) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  if (action === 'inc') {
    item.qty += 1;
  } else {
    item.qty -= 1;
    if (item.qty <= 0) { removeFromCart(productId); return; }
  }

  renderCart();
  updateCartBadge();
}

/**
 * Hitung total harga.
 * @returns {number}
 */
const calculateTotal = () =>
  cart.reduce((sum, i) => sum + i.price * i.qty, 0);

/**
 * Hitung total item.
 * @returns {number}
 */
const calculateTotalItems = () =>
  cart.reduce((sum, i) => sum + i.qty, 0);

/**
 * Kosongkan keranjang.
 */
function clearCart() {
  if (!cart.length) return;
  cart = [];
  renderCart();
  updateCartBadge();
  showToast('Keranjang dikosongkan.', '🗑️');
}

/**
 * Update badge jumlah di navbar.
 */
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const total = calculateTotalItems();
  if (total > 0) {
    badge.textContent = total > 99 ? '99+' : total;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

/* =====================================================================
   5. WHATSAPP CHECKOUT
   ===================================================================== */

function sendToWhatsApp() {
  if (!cart.length) { showToast('Keranjang masih kosong!', '!'); return; }

  // =============================================
  // GANTI NOMOR WHATSAPP DI SINI
  // Format: 62 + nomor tanpa angka 0 di depan
  // Contoh: 6281234567890
  // =============================================
  const WA_NUMBER = '6287773860636' ;

  let msg = 'Halo, saya ingin memesan:\n\n';
  cart.forEach(i => {
    msg += `• ${i.name} x${i.qty} = ${formatRupiah(i.price * i.qty)}\n`;
  });
  const delivery = 10000;
  msg += `\n────────────────\n`;
  msg += `Subtotal : ${formatRupiah(calculateTotal())}\n`;
  msg += `Ongkir   : ${formatRupiah(delivery)}\n`;
  msg += `Total    : ${formatRupiah(calculateTotal() + delivery)}\n`;
  msg += `\nMohon konfirmasi. Terima kasih! 🙏`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* =====================================================================
   6. RENDER – Products
   ===================================================================== */

/** Label badge per kategori */
const categoryLabel = { 'main-course': 'Main', 'drinks': 'Drinks', 'dessert': 'Dessert' };

/**
 * Render product grid berdasarkan filter aktif.
 * Menggunakan stagger Anime.js.
 */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list = activeFilter === 'all'
    ? products
    : products.filter(p => p.category === activeFilter);

  grid.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = p.id;

    card.innerHTML = `
      <div class="product-card__img-wrapper">
        <img src="${p.image}" alt="${p.name}" class="product-card__img" loading="lazy" />
        <span class="product-card__badge product-card__badge--${p.category}">
          ${categoryLabel[p.category]}
        </span>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <div class="product-card__price">
            <span>Rp</span>${p.price.toLocaleString('id-ID')}
          </div>
          <button
            id="add-btn-${p.id}"
            class="product-card__btn"
            onclick="addToCart(${p.id}, this)"
            aria-label="Tambah ${p.name} ke keranjang"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Stagger animation: fade + translate + scale
  anime({
    targets: '.product-card',
    opacity:    [0, 1],
    translateY: [32, 0],
    scale:      [0.94, 1],
    duration:   550,
    easing:     'easeOutExpo',
    delay:      anime.stagger(60)
  });
}

/* =====================================================================
   7. RENDER – Cart
   ===================================================================== */

function renderCart() {
  const items  = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  /* --- Empty state --- */
  if (!cart.length) {
    items.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <p class="cart-empty__title">Keranjang Kosong</p>
        <p class="cart-empty__subtitle">Yuk tambahkan menu favoritmu!</p>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  /* --- Items --- */
  items.innerHTML = cart.map(i => `
    <div class="cart-item" id="cart-item-${i.id}">
      <img src="${i.image}" alt="${i.name}" class="cart-item__img" loading="lazy" />
      <div class="cart-item__info">
        <p class="cart-item__name">${i.name}</p>
        <p class="cart-item__price">${formatRupiah(i.price)}</p>
        <div class="cart-item__controls">
          <button class="cart-item__qty-btn" onclick="updateQuantity(${i.id},'dec')" aria-label="Kurangi">−</button>
          <span  class="cart-item__qty">${i.qty}</span>
          <button class="cart-item__qty-btn" onclick="updateQuantity(${i.id},'inc')" aria-label="Tambah">+</button>
          <button class="cart-item__remove"  onclick="removeFromCart(${i.id})" aria-label="Hapus">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  /* --- Summary + Actions --- */
  const sub      = calculateTotal();
  const delivery = 10000;
  const total    = sub + delivery;
  const totalQty = calculateTotalItems();

  footer.innerHTML = `
    <div class="cart-summary">
      <div class="cart-summary__row">
        <span>Subtotal (${totalQty} item)</span>
        <span>${formatRupiah(sub)}</span>
      </div>
      <div class="cart-summary__row">
        <span>Ongkir</span>
        <span>${formatRupiah(delivery)}</span>
      </div>
      <div class="cart-summary__row cart-summary__row--total">
        <span>Total</span>
        <span>${formatRupiah(total)}</span>
      </div>
    </div>
    <div class="cart-actions">
      <button class="cart-btn-wa" onclick="sendToWhatsApp()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        Pesan via WhatsApp
      </button>
      <button class="cart-btn-clear" onclick="clearCart()">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
          <path d="M10 11v6M14 11v6"/>
          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
        </svg>
        Kosongkan Keranjang
      </button>
    </div>
  `;
}

/* =====================================================================
   8. FILTER
   ===================================================================== */

/**
 * Filter produk berdasarkan kategori.
 * @param {string} category
 * @param {HTMLElement} btnEl
 */
function filterProducts(category, btnEl) {
  activeFilter = category;
  document.querySelectorAll('.category__btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  renderProducts();
}

/* =====================================================================
   9. CART SIDEBAR TOGGLE
   ===================================================================== */

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  sidebar.classList.contains('active') ? closeCart() : openCart();
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('active');
  document.getElementById('overlay').classList.add('active');
  document.body.classList.add('cart-open');
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
  document.body.classList.remove('cart-open');
}

/* =====================================================================
   10. MOBILE MENU
   ===================================================================== */

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('active');
}

function closeMobileMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('active');
}

/* =====================================================================
   11. ANIMATIONS (Anime.js)
   ===================================================================== */

/** Hero entrance – stagger per elemen */
function animateHero() {
  const seq = [
    { targets: '#heroEyebrow', delay: 200 },
    { targets: '#heroTitle',   delay: 380 },
    { targets: '#heroSubtitle',delay: 520 },
    { targets: '#heroActions', delay: 660 },
    { targets: '#heroStats',   delay: 800 }
  ];

  seq.forEach(({ targets, delay }) => {
    anime({
      targets,
      opacity:    [0, 1],
      translateY: [30, 0],
      duration:   900,
      easing:     'easeOutExpo',
      delay
    });
  });
}

/** Bounce animation pada tombol + yang diklik */
function animateAddButton(btnEl) {
  if (!btnEl) return;
  anime({
    targets:  btnEl,
    scale:    [1, 1.35, 0.85, 1.1, 1],
    duration: 480,
    easing:   'easeInOutElastic(1, .7)'
  });
}

/** Shake animasi cart icon di navbar */
function animateCartIcon() {
  anime({
    targets:  '#cartBtn',
    rotate:   [0, -14, 14, -9, 9, -4, 4, 0],
    duration: 550,
    easing:   'easeInOutSine'
  });
}

/** Category filter fade in saat load */
function animateCategoryFilters() {
  anime({
    targets:    '.category__btn',
    opacity:    [0, 1],
    translateX: [-12, 0],
    duration:   400,
    easing:     'easeOutExpo',
    delay:      anime.stagger(60)
  });
}

/** IntersectionObserver – fade-in section saat scroll */
function initScrollReveal() {
  const els = document.querySelectorAll('.category, .menu, .footer');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      anime({
        targets:    entry.target,
        opacity:    [0, 1],
        translateY: [24, 0],
        duration:   700,
        easing:     'easeOutExpo'
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  els.forEach(el => {
    el.style.opacity = '0';
    io.observe(el);
  });
}

/* =====================================================================
   12. NAVBAR – Scroll & Active Link
   ===================================================================== */

function initNavbar() {
  const nav = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    highlightNavLink();
  }, { passive: true });
}

function highlightNavLink() {
  const anchors = [
    { id: 'home',     nav: 'home' },
    { id: 'category', nav: 'category' },
    { id: 'menu',     nav: 'menu' },
    { id: 'footer',   nav: 'contact' }
  ];
  const scrollY = window.scrollY + 100;

  anchors.forEach(({ id, nav }) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const top    = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      document.querySelectorAll('.navbar__link').forEach(l => {
        l.classList.toggle('active', l.dataset.nav === nav);
      });
    }
  });
}

/* =====================================================================
   13. LOADER
   ===================================================================== */

function initLoader() {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    anime({
      targets:  loader,
      opacity:  [1, 0],
      duration: 500,
      easing:   'easeInExpo',
      complete: () => {
        loader.classList.add('hidden');
        animateHero();
      }
    });
  }, 2000);
}

/* =====================================================================
   14. INIT
   ===================================================================== */

function init() {
  renderProducts();
  renderCart();
  initNavbar();
  initLoader();

  /* Event: tutup mobile menu saat klik link */
  document.querySelectorAll('.navbar__link').forEach(l =>
    l.addEventListener('click', closeMobileMenu)
  );

  /* Event: ESC menutup cart dan mobile menu */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeMobileMenu(); }
  });

  /* Delay scroll reveal & filter anim setelah loader */
  setTimeout(() => {
    animateCategoryFilters();
    initScrollReveal();
  }, 2200);
}

document.addEventListener('DOMContentLoaded', init);
