const STORAGE_KEY = 'syfashion_store_v1';

const PRESET_IMAGES = [
  'images/outfit-1.jpg',
  'images/outfit-2.jpg',
  'images/outfit-3.jpg',
  'images/outfit-4.jpg',
  'images/outfit-5.jpg',
  'images/outfit-6.jpg',
  'images/outfit-7.jpg',
  'images/hero-1.jpg',
  'images/hero-2.jpg'
];

const DEFAULT_STATE = {
  settings: {
    brandName: 'SYFASHION',
    announcement: 'ร้านแฟชั่นเสื้อผ้า SYFASHION 2026 คอลเลกชันใหม่ ส่งไว ไม่มีค่าบริการแอบแฝง',
    introTitle: 'คอลเลกชันใหม่ อัปเดตไว ครบทุกสไตล์',
    introDesc: 'หากคุณกำลังมองหาเสื้อผ้าแฟชั่น สตรีทแวร์ มินิมอล และลุคออกงานที่คัดสรรมาอย่างดี — SYFASHION รวมชุดสวยอัปเดตใหม่ทุกสัปดาห์ พร้อมระบบเลือกไซส์ บันทึกรายการโปรด และสั่งซื้อได้ทันทีตลอด 24 ชั่วโมง'
  },
  categories: ['เสื้อผ้าผู้หญิง', 'เสื้อผ้าผู้ชาย', 'สตรีทแวร์', 'มินิมอล'],
  styles: ['Streetwear', 'Minimal', 'Y2K', 'Casual', 'Vintage', 'Luxury', 'Techwear', 'Oversized'],
  banners: [
    {
      id: 'b1',
      title: 'Shadow Trench & Layered Streetwear Collection 2026',
      category: 'สตรีทแวร์',
      styles: 'Oversized, Streetwear, Luxury',
      rating: '4.9',
      desc: 'คอลเลกชันโอเวอร์โค้ทและสตรีทแวร์โทนเข้ม ดีไซน์เนี้ยบ แมตช์ง่ายทุกลุค พร้อมจัดส่งด่วนทั่วประเทศ',
      ctaText: 'ช้อปคอลเลกชันนี้ >',
      image: 'images/hero-1.jpg',
      linkedProductId: 'p1'
    },
    {
      id: 'b2',
      title: 'Crimson Night Varsity Jacket Limited Drop',
      category: 'เสื้อผ้าผู้ชาย',
      styles: 'Streetwear, Vintage, Y2K',
      rating: '4.8',
      desc: 'แจ็คเก็ตวาร์ซิตี้หนังสลับวูลสีแดงเข้ม-ดำ รุ่นลิมิเต็ด ใส่เด่นสะดุดตาทุกค่ำคืน',
      ctaText: 'ดูรายละเอียดชุด >',
      image: 'images/hero-2.jpg',
      linkedProductId: 'p7'
    }
  ],
  products: [
    {
      id: 'p1',
      name: 'Shadow Graphic Hoodie & Cargo Set',
      category: 'สตรีทแวร์',
      styles: ['Streetwear', 'Oversized', 'Casual'],
      price: 1490,
      discountPercent: 0,
      stock: 24,
      sizes: ['M', 'L', 'XL'],
      badgeTop: 'HOT',
      badgeBottom: '★ IN STOCK',
      rating: 4.9,
      image: 'images/outfit-1.jpg',
      desc: 'เซตฮู้ดดี้โอเวอร์ไซส์ผ้าคอตตอนหนาพิเศษ 420gsm พร้อมกางเกงคาร์โก้ทรงกระบอกใหญ่ ใส่สบาย ลุคสตรีทเท่ลงตัว',
      createdAt: 1730000007
    },
    {
      id: 'p2',
      name: 'Charcoal Oversized Blazer & Trousers',
      category: 'เสื้อผ้าผู้ชาย',
      styles: ['Minimal', 'Luxury', 'Oversized'],
      price: 2290,
      discountPercent: 15,
      stock: 16,
      sizes: ['M', 'L', 'XL'],
      badgeTop: 'SALE',
      badgeBottom: '-15%',
      rating: 4.8,
      image: 'images/outfit-2.jpg',
      desc: 'เบลเซอร์ทรงโอเวอร์ไซส์สีเทาชาร์โคลตัดเย็บประณีต คู่กางเกงสแล็คจีบหน้า ใส่ทำงานหรือออกงานได้ทันที',
      createdAt: 1730000006
    },
    {
      id: 'p3',
      name: 'Y2K Cropped Leather & Denim Skirt',
      category: 'เสื้อผ้าผู้หญิง',
      styles: ['Y2K', 'Streetwear'],
      price: 1790,
      discountPercent: 0,
      stock: 19,
      sizes: ['S', 'M', 'L'],
      badgeTop: 'NEW',
      badgeBottom: '★ TRENDING',
      rating: 4.9,
      image: 'images/outfit-3.jpg',
      desc: 'แจ็คเก็ตหนังครอปสไตล์ Y2K จับคู่กระโปรงยีนส์ยาวผ่าหน้า เพิ่มความเปรี้ยวเท่แบบแฟชั่นนิสต้า',
      createdAt: 1730000005
    },
    {
      id: 'p4',
      name: 'Vintage Washed Denim & Turtleneck',
      category: 'เสื้อผ้าผู้ชาย',
      styles: ['Vintage', 'Casual'],
      price: 1650,
      discountPercent: 10,
      stock: 12,
      sizes: ['S', 'M', 'L', 'XL'],
      badgeTop: 'CLASSIC',
      badgeBottom: '-10%',
      rating: 4.7,
      image: 'images/outfit-4.jpg',
      desc: 'แจ็คเก็ตยีนส์ฟอกสีวินเทจเลเยอร์กับเสื้อคอเต่าสีดำ ให้ลุคอบอุ่นคลาสสิกและดูดีมีมิติ',
      createdAt: 1730000004
    },
    {
      id: 'p5',
      name: 'Midnight Satin Slip Dress & Wool Coat',
      category: 'เสื้อผ้าผู้หญิง',
      styles: ['Luxury', 'Minimal'],
      price: 2590,
      discountPercent: 20,
      stock: 9,
      sizes: ['S', 'M', 'L'],
      badgeTop: 'LUXURY',
      badgeBottom: '-20%',
      rating: 5.0,
      image: 'images/outfit-5.jpg',
      desc: 'เดรสผ้าซาตินสีดำเงางามสัมผัสนุ่มลื่น คลุมทับด้วยโค้ทวูลทรงสวย หรูหราสำหรับมื้อค่ำและงานพิเศษ',
      createdAt: 1730000003
    },
    {
      id: 'p6',
      name: 'Warm Beige Knit Cardigan & Wide Pants',
      category: 'มินิมอล',
      styles: ['Minimal', 'Casual'],
      price: 1390,
      discountPercent: 0,
      stock: 28,
      sizes: ['Free Size', 'S', 'M', 'L'],
      badgeTop: 'COZY',
      badgeBottom: '★ BESTSELLER',
      rating: 4.8,
      image: 'images/outfit-6.jpg',
      desc: 'คาร์ดิแกนไหมพรมถักร่องสีเบจอบอุ่น จับคู่กางเกงทรงหลวมสีครีม นุ่มสบาย ใส่ได้ทุกวันสไตล์มินิมอล',
      createdAt: 1730000002
    },
    {
      id: 'p7',
      name: 'Cyber Techwear Windbreaker & Utility',
      category: 'สตรีทแวร์',
      styles: ['Techwear', 'Streetwear'],
      price: 2190,
      discountPercent: 25,
      stock: 14,
      sizes: ['M', 'L', 'XL'],
      badgeTop: 'LIMITED',
      badgeBottom: '-25%',
      rating: 4.9,
      image: 'images/outfit-7.jpg',
      desc: 'เสื้อคลุมกันลมเทคแวร์สีดำด้านพร้อมสายรัดฟังก์ชัน และกางเกงคาร์โก้อเนกประสงค์ กันละอองน้ำ ใส่เท่ล้ำอนาคต',
      createdAt: 1730000001
    }
  ],
  wishlist: ['p1', 'p3'],
  cart: [],
  orders: [
    {
      id: 'ORD-202601',
      customerName: 'คุณพิมพ์ชนก',
      phone: '089-123-4567',
      address: 'กรุงเทพมหานคร',
      items: [{ productId: 'p3', name: 'Y2K Cropped Leather & Denim Skirt', size: 'M', qty: 1, price: 1790 }],
      total: 1790,
      status: 'กำลังจัดส่ง',
      createdAt: '27/11/2026 08:15'
    }
  ]
};

// State Management
let state = loadState();
let activeCategory = 'all';
let activeStyle = '';
let searchQuery = '';
let heroIndex = 0;
let activeAdminTab = 'outfits';
let editingProductId = null;
let editingBannerId = null;
let currentFormImage = 'images/outfit-1.jpg';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getFinalPrice(product) {
  const discount = Number(product.discountPercent) || 0;
  if (discount <= 0) return Number(product.price);
  return Math.round(Number(product.price) * (1 - discount / 100));
}

function formatPrice(num) {
  return '฿' + Number(num).toLocaleString('th-TH');
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// Render Storefront
function renderAll() {
  renderSettings();
  renderNavAndBadges();
  renderHero();
  renderStyleStrip();
  renderCategoryTabs();
  renderProductGrid();
  renderLowerLists();
}

function renderSettings() {
  document.getElementById('announcementText').textContent = state.settings.announcement;
  document.getElementById('brandLogo').textContent = state.settings.brandName;
  document.getElementById('introTitle').textContent = state.settings.introTitle;
  document.getElementById('introDesc').textContent = state.settings.introDesc;
}

function renderNavAndBadges() {
  document.getElementById('wishlistCount').textContent = state.wishlist.length;
  const totalCart = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCart;

  document.querySelectorAll('.nav-link[data-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === activeCategory);
  });
}

function renderHero() {
  const banners = state.banners;
  if (!banners.length) {
    document.getElementById('heroSection').classList.add('hidden');
    return;
  }
  document.getElementById('heroSection').classList.remove('hidden');
  if (heroIndex >= banners.length) heroIndex = 0;
  const slide = banners[heroIndex];

  document.getElementById('heroBg').style.backgroundImage = `url('${slide.image}')`;
  document.getElementById('heroContent').innerHTML = `
    <h1 class="hero-title">${escapeHtml(slide.title)}</h1>
    <div class="hero-meta">
      <span class="hero-rating-pill">★ ${escapeHtml(slide.rating || '4.9')}</span>
      <span>ประเภท: <strong>${escapeHtml(slide.category)}</strong></span>
      <span>• สไตล์: ${escapeHtml(slide.styles)}</span>
    </div>
    <p class="hero-desc">${escapeHtml(slide.desc)}</p>
    <button class="hero-cta" id="heroCtaBtn">${escapeHtml(slide.ctaText || 'ช้อปเลย >')}</button>
  `;

  document.getElementById('heroCtaBtn').onclick = () => {
    if (slide.linkedProductId && state.products.some(p => p.id === slide.linkedProductId)) {
      openProductModal(slide.linkedProductId);
    } else {
      activeCategory = slide.category || 'all';
      renderAll();
      document.getElementById('productGrid').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dotsWrap = document.getElementById('heroDots');
  dotsWrap.innerHTML = banners.map((_, i) =>
    `<button class="hero-dot ${i === heroIndex ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join('');
  dotsWrap.querySelectorAll('.hero-dot').forEach(dot => {
    dot.onclick = () => {
      heroIndex = Number(dot.dataset.idx);
      renderHero();
    };
  });
}

function renderStyleStrip() {
  const wrap = document.getElementById('styleTags');
  wrap.innerHTML = state.styles.map(style => `
    <button class="style-tag-btn ${activeStyle === style ? 'active' : ''}" data-style="${escapeHtml(style)}">
      ${escapeHtml(style)}
    </button>
  `).join('');

  wrap.querySelectorAll('.style-tag-btn').forEach(btn => {
    btn.onclick = () => {
      activeStyle = activeStyle === btn.dataset.style ? '' : btn.dataset.style;
      renderAll();
    };
  });
}

function renderCategoryTabs() {
  const wrap = document.getElementById('categoryTabs');
  const tabs = [
    { key: 'all', label: 'ทั้งหมด' },
    ...state.categories.map(c => ({ key: c, label: c })),
    { key: 'sale', label: 'ลดราคาพิเศษ' }
  ];

  wrap.innerHTML = tabs.map(t => `
    <button class="panel-tab ${activeCategory === t.key ? 'active' : ''}" data-cat="${escapeHtml(t.key)}">
      ${escapeHtml(t.label)}
    </button>
  `).join('');

  wrap.querySelectorAll('.panel-tab').forEach(btn => {
    btn.onclick = () => {
      activeCategory = btn.dataset.cat;
      renderAll();
    };
  });
}

function getFilteredProducts() {
  return state.products.filter(p => {
    if (activeCategory === 'wishlist' && !state.wishlist.includes(p.id)) return false;
    if (activeCategory === 'sale' && !(Number(p.discountPercent) > 0)) return false;
    if (!['all', 'wishlist', 'sale'].includes(activeCategory) && p.category !== activeCategory) return false;
    if (activeStyle && !(p.styles || []).includes(activeStyle)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${p.name} ${p.category} ${(p.styles || []).join(' ')} ${p.desc}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProductGrid() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const chip = document.getElementById('activeFilterChip');
  const titleEl = document.getElementById('mainGridTitle');

  titleEl.textContent = activeCategory === 'wishlist' ? 'รายการโปรดของคุณ' : 'ชุดแฟชั่นยอดนิยม';
  if (activeStyle || searchQuery.trim()) {
    chip.classList.remove('hidden');
    chip.textContent = [activeStyle, searchQuery.trim()].filter(Boolean).join(' • ');
  } else {
    chip.classList.add('hidden');
  }

  const items = getFilteredProducts();
  if (!items.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = items.map(p => {
    const finalPrice = getFinalPrice(p);
    const hasDiscount = Number(p.discountPercent) > 0;
    const isFav = state.wishlist.includes(p.id);
    const bottomBadge = hasDiscount ? `-${p.discountPercent}%` : (p.badgeBottom || '★ IN STOCK');

    return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-poster">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          <button class="card-fav-btn ${isFav ? 'active' : ''}" data-fav="${p.id}" title="บันทึกรายการโปรด">♥</button>
          ${p.badgeTop ? `<span class="card-badge-top">${escapeHtml(p.badgeTop)}</span>` : ''}
          <span class="card-badge-bottom">${escapeHtml(bottomBadge)}</span>
        </div>
        <div class="card-body">
          <h4 class="card-title">${escapeHtml(p.name)}</h4>
          <div class="card-price-row">
            <span class="card-price">${formatPrice(finalPrice)}</span>
            ${hasDiscount ? `<span class="card-price-old">${formatPrice(p.price)}</span>` : ''}
          </div>
          <div class="card-meta-sub">คงเหลือ ${p.stock} ชุด • ${(p.sizes || []).slice(0, 3).join('/')}</div>
          <div class="card-rating">★★★★★ <span>${p.rating || '4.8'}</span></div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.onclick = (e) => {
      if (e.target.closest('[data-fav]')) return;
      openProductModal(card.dataset.id);
    };
  });

  grid.querySelectorAll('[data-fav]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      toggleWishlist(btn.dataset.fav);
    };
  });
}

function renderLowerLists() {
  const latest = [...state.products].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4);
  const onSale = state.products.filter(p => Number(p.discountPercent) > 0).slice(0, 4);
  const recList = onSale.length ? onSale : state.products.slice(0, 4);

  document.getElementById('latestList').innerHTML = latest.map(renderCompactItem).join('');
  document.getElementById('saleList').innerHTML = recList.map(renderCompactItem).join('');

  document.querySelectorAll('.compact-item').forEach(el => {
    el.onclick = () => openProductModal(el.dataset.id);
  });
}

function renderCompactItem(p) {
  const finalPrice = getFinalPrice(p);
  const hasDiscount = Number(p.discountPercent) > 0;
  return `
    <div class="compact-item" data-id="${p.id}">
      <img class="compact-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
      <div class="compact-info">
        <div class="compact-title">${escapeHtml(p.name)}</div>
        <div class="compact-sub">${escapeHtml(p.category)} • คงเหลือ ${p.stock} ชุด</div>
      </div>
      <div class="compact-right">
        <div class="compact-price">${formatPrice(finalPrice)}</div>
        ${hasDiscount ? `<span class="compact-badge">ลด ${p.discountPercent}%</span>` : `<span class="compact-sub">★ ${p.rating}</span>`}
      </div>
    </div>
  `;
}

function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(x => x !== id);
    showToast('นำออกจากรายการโปรดแล้ว');
  } else {
    state.wishlist.push(id);
    showToast('บันทึกลงรายการโปรดแล้ว');
  }
  saveState();
  renderAll();
}

// Product Detail Modal
function openProductModal(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  const finalPrice = getFinalPrice(p);
  const hasDiscount = Number(p.discountPercent) > 0;
  const isFav = state.wishlist.includes(p.id);
  const sizes = p.sizes && p.sizes.length ? p.sizes : ['Free Size'];
  let selectedSize = sizes[0];

  const modal = document.getElementById('productModal');
  const content = document.getElementById('productDetailContent');
  content.innerHTML = `
    <div class="detail-img-wrap">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
    </div>
    <div class="detail-info">
      <div class="detail-tags">
        <span class="detail-tag">${escapeHtml(p.category)}</span>
        ${(p.styles || []).map(s => `<span class="detail-tag">${escapeHtml(s)}</span>`).join('')}
        ${p.badgeTop ? `<span class="detail-tag" style="color:#f87171">${escapeHtml(p.badgeTop)}</span>` : ''}
      </div>
      <h2>${escapeHtml(p.name)}</h2>
      <div class="detail-price-box">
        <span class="detail-price">${formatPrice(finalPrice)}</span>
        ${hasDiscount ? `<span class="detail-price-old">${formatPrice(p.price)}</span><span class="compact-badge">ลด ${p.discountPercent}%</span>` : ''}
      </div>
      <p class="detail-desc">${escapeHtml(p.desc || 'ชุดแฟชั่นคัดสรรคุณภาพดีจาก SYFASHION')}</p>
      <div>
        <strong style="font-size:13px">เลือกไซส์:</strong> (คงเหลือ ${p.stock} ชุด)
        <div class="size-picker" id="modalSizePicker">
          ${sizes.map((s, idx) => `<button class="size-pill ${idx === 0 ? 'active' : ''}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
        </div>
      </div>
      <div class="detail-actions">
        <button class="btn-primary" id="modalAddCartBtn" ${p.stock <= 0 ? 'disabled' : ''}>
          ${p.stock > 0 ? '🛒 เพิ่มลงตะกร้า' : 'สินค้าหมดชั่วคราว'}
        </button>
        <button class="btn-secondary" id="modalFavBtn">${isFav ? '♥ อยู่ในรายการโปรด' : '♡ บันทึกรายการโปรด'}</button>
        <button class="btn-amber" id="modalEditAdminBtn">⚙ แก้ไขชุดนี้ (Admin)</button>
      </div>
    </div>
  `;

  content.querySelectorAll('.size-pill').forEach(btn => {
    btn.onclick = () => {
      selectedSize = btn.dataset.size;
      content.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  document.getElementById('modalAddCartBtn').onclick = () => {
    addToCart(p.id, selectedSize);
    closeModal('productModal');
  };

  document.getElementById('modalFavBtn').onclick = () => {
    toggleWishlist(p.id);
    openProductModal(p.id);
  };

  document.getElementById('modalEditAdminBtn').onclick = () => {
    closeModal('productModal');
    openAdminWithProduct(p.id);
  };

  modal.classList.remove('hidden');
}

// Cart & Checkout
function addToCart(productId, size) {
  const p = state.products.find(x => x.id === productId);
  if (!p || p.stock <= 0) return showToast('สินค้าหมดสต็อก');
  const existing = state.cart.find(c => c.productId === productId && c.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      productId,
      name: p.name,
      image: p.image,
      size,
      qty: 1,
      price: getFinalPrice(p)
    });
  }
  saveState();
  renderNavAndBadges();
  showToast(`เพิ่ม "${p.name}" (${size}) ลงตะกร้าแล้ว`);
}

function openCartModal() {
  const modal = document.getElementById('cartModal');
  const body = document.getElementById('cartBody');

  if (!state.cart.length) {
    body.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px 0">ตะกร้าสินค้ายังว่างอยู่</p>`;
    modal.classList.remove('hidden');
    return;
  }

  const total = state.cart.reduce((s, item) => s + item.price * item.qty, 0);
  body.innerHTML = `
    <div>
      ${state.cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${escapeHtml(item.image)}" alt="" />
          <div style="flex:1">
            <div style="font-weight:700;font-size:13.5px">${escapeHtml(item.name)}</div>
            <div style="font-size:12px;color:var(--text-muted)">ไซส์: ${escapeHtml(item.size)} • ${formatPrice(item.price)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-cart-dec="${idx}">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-cart-inc="${idx}">+</button>
          </div>
          <button class="btn-danger" data-cart-del="${idx}">ลบ</button>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0;font-size:16px;font-weight:800">
      <span>ยอดรวมทั้งหมด</span>
      <span style="color:var(--accent-red)">${formatPrice(total)}</span>
    </div>
    <form id="checkoutForm" class="form-grid">
      <div class="form-group">
        <label>ชื่อผู้สั่งซื้อ</label>
        <input class="form-control" name="customerName" required placeholder="เช่น คุณสมชาย" />
      </div>
      <div class="form-group">
        <label>เบอร์โทรศัพท์</label>
        <input class="form-control" name="phone" required placeholder="08x-xxx-xxxx" />
      </div>
      <div class="form-group full">
        <label>ที่อยู่จัดส่ง</label>
        <input class="form-control" name="address" required placeholder="บ้านเลขที่ ถนน เขต/อำเภอ จังหวัด" />
      </div>
      <div class="form-group full">
        <button type="submit" class="btn-primary" style="width:100%">ยืนยันสั่งซื้อสินค้า (${formatPrice(total)})</button>
      </div>
    </form>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.cartDec);
      if (state.cart[i].qty > 1) state.cart[i].qty--;
      else state.cart.splice(i, 1);
      saveState();
      renderNavAndBadges();
      openCartModal();
    };
  });

  body.querySelectorAll('[data-cart-inc]').forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.cartInc);
      state.cart[i].qty++;
      saveState();
      renderNavAndBadges();
      openCartModal();
    };
  });

  body.querySelectorAll('[data-cart-del]').forEach(btn => {
    btn.onclick = () => {
      state.cart.splice(Number(btn.dataset.cartDel), 1);
      saveState();
      renderNavAndBadges();
      openCartModal();
    };
  });

  document.getElementById('checkoutForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const order = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      customerName: fd.get('customerName'),
      phone: fd.get('phone'),
      address: fd.get('address'),
      items: structuredClone(state.cart),
      total,
      status: 'รอดำเนินการ',
      createdAt: new Date().toLocaleString('th-TH')
    };
    state.cart.forEach(ci => {
      const prod = state.products.find(p => p.id === ci.productId);
      if (prod) prod.stock = Math.max(0, prod.stock - ci.qty);
    });
    state.orders.unshift(order);
    state.cart = [];
    saveState();
    renderAll();
    closeModal('cartModal');
    showToast(`สั่งซื้อสำเร็จ! รหัสออเดอร์ ${order.id}`);
  };

  modal.classList.remove('hidden');
}

// ================= ADMIN PANEL =================
const ADMIN_USER = 'prct';
const ADMIN_PASS = 'Prct2522';
let isAdminLoggedIn = sessionStorage.getItem('syfashion_admin_auth') === 'true';
let pendingAdminTab = 'outfits';

function openAdminModal(tab = 'outfits') {
  if (!isAdminLoggedIn) {
    pendingAdminTab = tab;
    const form = document.getElementById('adminLoginForm');
    form.reset();
    document.getElementById('adminLoginError').classList.add('hidden');
    document.getElementById('adminLoginModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('adminUsernameInput').focus(), 50);
    return;
  }
  activeAdminTab = tab;
  document.getElementById('adminModal').classList.remove('hidden');
  renderAdminPanel();
}

function openAdminWithProduct(id) {
  editingProductId = id;
  const p = state.products.find(x => x.id === id);
  currentFormImage = p ? p.image : PRESET_IMAGES[0];
  openAdminModal('form');
}

function renderAdminPanel() {
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === activeAdminTab);
  });

  const container = document.getElementById('adminContent');
  if (activeAdminTab === 'outfits') renderAdminOutfits(container);
  else if (activeAdminTab === 'form') renderAdminOutfitForm(container);
  else if (activeAdminTab === 'banners') renderAdminBanners(container);
  else if (activeAdminTab === 'settings') renderAdminSettings(container);
  else if (activeAdminTab === 'orders') renderAdminOrders(container);
}

function renderAdminOutfits(container) {
  const totalStock = state.products.reduce((s, p) => s + Number(p.stock || 0), 0);
  const saleCount = state.products.filter(p => Number(p.discountPercent) > 0).length;
  const totalRevenue = state.orders.reduce((s, o) => s + Number(o.total || 0), 0);

  container.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-label">จำนวนชุดทั้งหมด</div><div class="stat-value">${state.products.length} แบบ</div></div>
      <div class="stat-card"><div class="stat-label">สต็อกรวมในร้าน</div><div class="stat-value">${totalStock} ชุด</div></div>
      <div class="stat-card"><div class="stat-label">กำลังจัดโปรลดราคา</div><div class="stat-value" style="color:#f87171">${saleCount} ชุด</div></div>
      <div class="stat-card"><div class="stat-label">ยอดขายสะสม</div><div class="stat-value" style="color:#34d399">${formatPrice(totalRevenue)}</div></div>
    </div>

    <div class="admin-toolbar">
      <h3 style="font-size:15px">รายการชุดเสื้อผ้าทั้งหมด (เพิ่ม / ลดราคา / ปรับสต็อก / ลบ)</h3>
      <button class="btn-primary" id="adminAddNewBtn">+ เพิ่มชุดใหม่</button>
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>
            <th>รูป</th>
            <th>ชื่อชุด / หมวดหมู่</th>
            <th>ราคา &amp; ส่วนลด</th>
            <th>สต็อก</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          ${state.products.map(p => {
            const finalPrice = getFinalPrice(p);
            return `
              <tr>
                <td><img class="admin-thumb" src="${escapeHtml(p.image)}" alt="" /></td>
                <td>
                  <div style="font-weight:700">${escapeHtml(p.name)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted)">${escapeHtml(p.category)} • ${(p.styles || []).join(', ')}</div>
                </td>
                <td>
                  <div style="font-weight:700">${formatPrice(finalPrice)}</div>
                  ${p.discountPercent > 0 ? `<div style="font-size:11px;color:#f87171">ลด ${p.discountPercent}% (จาก ${formatPrice(p.price)})</div>` : `<div style="font-size:11px;color:var(--text-dim)">ราคาปกติ</div>`}
                </td>
                <td>
                  <div class="qty-controls">
                    <button class="qty-btn" data-stock-dec="${p.id}">-</button>
                    <strong style="min-width:24px;text-align:center">${p.stock}</strong>
                    <button class="qty-btn" data-stock-inc="${p.id}">+</button>
                  </div>
                </td>
                <td>
                  <div class="admin-actions-cell">
                    <button class="btn-blue" data-edit-prod="${p.id}">แก้ไข</button>
                    <button class="btn-amber" data-quick-sale="${p.id}">${p.discountPercent > 0 ? 'ยกเลิกลด' : 'ลด 20%'}</button>
                    <button class="btn-danger" data-del-prod="${p.id}">ลบชุด</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('adminAddNewBtn').onclick = () => {
    editingProductId = null;
    currentFormImage = PRESET_IMAGES[0];
    activeAdminTab = 'form';
    renderAdminPanel();
  };

  container.querySelectorAll('[data-stock-dec]').forEach(btn => {
    btn.onclick = () => {
      const p = state.products.find(x => x.id === btn.dataset.stockDec);
      if (p) p.stock = Math.max(0, Number(p.stock) - 1);
      saveState(); renderAll(); renderAdminPanel();
    };
  });

  container.querySelectorAll('[data-stock-inc]').forEach(btn => {
    btn.onclick = () => {
      const p = state.products.find(x => x.id === btn.dataset.stockInc);
      if (p) p.stock = Number(p.stock) + 1;
      saveState(); renderAll(); renderAdminPanel();
    };
  });

  container.querySelectorAll('[data-quick-sale]').forEach(btn => {
    btn.onclick = () => {
      const p = state.products.find(x => x.id === btn.dataset.quickSale);
      if (!p) return;
      p.discountPercent = Number(p.discountPercent) > 0 ? 0 : 20;
      p.badgeTop = p.discountPercent > 0 ? 'SALE' : 'NEW';
      saveState(); renderAll(); renderAdminPanel();
      showToast(p.discountPercent > 0 ? `ลดราคา "${p.name}" 20% แล้ว` : `คืนราคาปกติ "${p.name}" แล้ว`);
    };
  });

  container.querySelectorAll('[data-edit-prod]').forEach(btn => {
    btn.onclick = () => openAdminWithProduct(btn.dataset.editProd);
  });

  container.querySelectorAll('[data-del-prod]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.delProd;
      state.products = state.products.filter(x => x.id !== id);
      state.wishlist = state.wishlist.filter(x => x !== id);
      saveState(); renderAll(); renderAdminPanel();
      showToast('ลบชุดออกจากร้านแล้ว');
    };
  });
}

function renderAdminOutfitForm(container) {
  const existing = editingProductId ? state.products.find(p => p.id === editingProductId) : null;
  if (existing && !currentFormImage) currentFormImage = existing.image;

  container.innerHTML = `
    <div class="admin-toolbar">
      <h3>${existing ? `แก้ไขชุด: ${escapeHtml(existing.name)}` : '➕ เพิ่มชุดแฟชั่นใหม่'}</h3>
      ${existing ? `<button class="btn-secondary" id="cancelEditBtn">ยกเลิกการแก้ไข / เพิ่มใหม่</button>` : ''}
    </div>

    <form id="outfitForm" class="form-grid">
      <div class="form-group">
        <label>ชื่อชุดเสื้อผ้า *</label>
        <input class="form-control" name="name" required value="${existing ? escapeHtml(existing.name) : ''}" placeholder="เช่น Oversized Street Hoodie" />
      </div>

      <div class="form-group">
        <label>หมวดหมู่หลัก</label>
        <select class="form-control" name="category">
          ${state.categories.map(c => `<option value="${escapeHtml(c)}" ${existing && existing.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>

      <div class="form-group">
        <label>ราคาปกติ (บาท) *</label>
        <input class="form-control" type="number" name="price" min="0" required value="${existing ? existing.price : 1290}" />
      </div>

      <div class="form-group">
        <label>ส่วนลด (%) — ใส่ 0 ถ้าไม่ลด</label>
        <input class="form-control" type="number" name="discountPercent" min="0" max="90" value="${existing ? existing.discountPercent : 0}" />
      </div>

      <div class="form-group">
        <label>จำนวนสต็อก (ชุด)</label>
        <input class="form-control" type="number" name="stock" min="0" value="${existing ? existing.stock : 20}" />
      </div>

      <div class="form-group">
        <label>ไซส์ที่มี (คั่นด้วยลูกน้ำ)</label>
        <input class="form-control" name="sizes" value="${existing ? escapeHtml((existing.sizes || []).join(', ')) : 'S, M, L, XL'}" />
      </div>

      <div class="form-group">
        <label>ป้ายกำกับมุมขวาบน (เช่น NEW, HOT, SALE)</label>
        <input class="form-control" name="badgeTop" value="${existing ? escapeHtml(existing.badgeTop || '') : 'NEW'}" />
      </div>

      <div class="form-group">
        <label>สไตล์แท็ก (คั่นด้วยลูกน้ำ)</label>
        <input class="form-control" name="styles" value="${existing ? escapeHtml((existing.styles || []).join(', ')) : 'Streetwear, Casual'}" />
      </div>

      <div class="form-group full">
        <label>รูปภาพชุด (อัปโหลดไฟล์จากเครื่อง / วางลิงก์ URL / เลือกรูปในร้าน)</label>
        <div class="image-upload-box">
          <img class="image-preview-thumb" id="formImagePreview" src="${escapeHtml(currentFormImage)}" alt="Preview" />
          <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:8px">
            <input type="file" id="formImageFile" accept="image/*" class="form-control" />
            <input type="text" id="formImageUrl" class="form-control" value="${escapeHtml(currentFormImage)}" placeholder="หรือวาง URL รูปภาพ เช่น images/outfit-1.jpg" />
            <div class="preset-gallery" id="presetGallery">
              ${PRESET_IMAGES.map(img => `
                <button type="button" class="preset-img-btn ${currentFormImage === img ? 'selected' : ''}" data-preset="${img}">
                  <img src="${img}" alt="" />
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="form-group full">
        <label>รายละเอียดชุด</label>
        <textarea class="form-control" name="desc" rows="3" placeholder="เนื้อผ้า ทรงชุด การแมตช์ลุค...">${existing ? escapeHtml(existing.desc || '') : ''}</textarea>
      </div>

      <div class="form-group full" style="flex-direction:row;gap:10px">
        <button type="submit" class="btn-primary">${existing ? 'บันทึกการแก้ไข' : 'เพิ่มชุดเข้าสู่ร้าน'}</button>
      </div>
    </form>
  `;

  if (existing) {
    document.getElementById('cancelEditBtn').onclick = () => {
      editingProductId = null;
      currentFormImage = PRESET_IMAGES[0];
      renderAdminPanel();
    };
  }

  const preview = document.getElementById('formImagePreview');
  const urlInput = document.getElementById('formImageUrl');

  document.getElementById('formImageFile').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      currentFormImage = reader.result;
      preview.src = currentFormImage;
      urlInput.value = '(อัปโหลดไฟล์รูปจากเครื่องแล้ว)';
    };
    reader.readAsDataURL(file);
  };

  urlInput.oninput = () => {
    if (urlInput.value && !urlInput.value.startsWith('(อัปโหลด')) {
      currentFormImage = urlInput.value.trim();
      preview.src = currentFormImage;
    }
  };

  container.querySelectorAll('.preset-img-btn').forEach(btn => {
    btn.onclick = () => {
      currentFormImage = btn.dataset.preset;
      preview.src = currentFormImage;
      urlInput.value = currentFormImage;
      container.querySelectorAll('.preset-img-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    };
  });

  document.getElementById('outfitForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      id: existing ? existing.id : 'p' + Date.now(),
      name: fd.get('name').trim(),
      category: fd.get('category'),
      price: Number(fd.get('price')) || 0,
      discountPercent: Number(fd.get('discountPercent')) || 0,
      stock: Number(fd.get('stock')) || 0,
      sizes: fd.get('sizes').split(',').map(s => s.trim()).filter(Boolean),
      badgeTop: fd.get('badgeTop').trim(),
      badgeBottom: Number(fd.get('discountPercent')) > 0 ? `-${fd.get('discountPercent')}%` : '★ IN STOCK',
      styles: fd.get('styles').split(',').map(s => s.trim()).filter(Boolean),
      rating: existing ? existing.rating : 4.9,
      image: currentFormImage || 'images/outfit-1.jpg',
      desc: fd.get('desc').trim(),
      createdAt: existing ? existing.createdAt : Date.now()
    };

    if (existing) {
      const idx = state.products.findIndex(p => p.id === existing.id);
      state.products[idx] = payload;
      showToast(`อัปเดต "${payload.name}" สำเร็จ`);
    } else {
      state.products.unshift(payload);
      showToast(`เพิ่มชุด "${payload.name}" เข้าร้านแล้ว`);
    }

    editingProductId = null;
    saveState();
    renderAll();
    activeAdminTab = 'outfits';
    renderAdminPanel();
  };
}

function renderAdminBanners(container) {
  container.innerHTML = `
    <div class="admin-toolbar">
      <h3>จัดการแบนเนอร์ Hero ด้านบน</h3>
    </div>
    <div class="compact-list" style="margin-bottom:20px">
      ${state.banners.map(b => `
        <div class="compact-item" style="cursor:default">
          <img class="compact-thumb" src="${escapeHtml(b.image)}" style="width:90px;height:52px" alt="" />
          <div class="compact-info">
            <div class="compact-title">${escapeHtml(b.title)}</div>
            <div class="compact-sub">${escapeHtml(b.category)} • ${escapeHtml(b.styles)}</div>
          </div>
          <button class="btn-danger" data-del-banner="${b.id}">ลบแบนเนอร์</button>
        </div>
      `).join('')}
    </div>

    <h4 style="margin-bottom:10px">➕ เพิ่มแบนเนอร์ใหม่</h4>
    <form id="bannerForm" class="form-grid">
      <div class="form-group">
        <label>หัวข้อแบนเนอร์ *</label>
        <input class="form-control" name="title" required placeholder="เช่น Summer Street Collection 2026" />
      </div>
      <div class="form-group">
        <label>หมวดหมู่</label>
        <select class="form-control" name="category">
          ${state.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>ปุ่ม CTA</label>
        <input class="form-control" name="ctaText" value="ช้อปคอลเลกชันนี้ >" />
      </div>
      <div class="form-group">
        <label>รูปแบนเนอร์ (URL หรือเลือกจากระบบ)</label>
        <select class="form-control" name="image">
          <option value="images/hero-1.jpg">Hero 1 (Trench & Streetwear)</option>
          <option value="images/hero-2.jpg">Hero 2 (Crimson Varsity)</option>
          ${PRESET_IMAGES.slice(0, 7).map((img, i) => `<option value="${img}">Outfit ${i + 1}</option>`).join('')}
        </select>
      </div>
      <div class="form-group full">
        <label>คำบรรยายสั้นๆ</label>
        <input class="form-control" name="desc" value="คอลเลกชันใหม่ล่าสุดจาก SYFASHION พร้อมจัดส่งทั่วไทย" />
      </div>
      <div class="form-group full">
        <button type="submit" class="btn-primary">เพิ่มแบนเนอร์</button>
      </div>
    </form>
  `;

  container.querySelectorAll('[data-del-banner]').forEach(btn => {
    btn.onclick = () => {
      state.banners = state.banners.filter(b => b.id !== btn.dataset.delBanner);
      saveState(); renderHero(); renderAdminPanel();
      showToast('ลบแบนเนอร์แล้ว');
    };
  });

  document.getElementById('bannerForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.banners.push({
      id: 'b' + Date.now(),
      title: fd.get('title').trim(),
      category: fd.get('category'),
      styles: 'New Arrival, Featured',
      rating: '4.9',
      desc: fd.get('desc').trim(),
      ctaText: fd.get('ctaText').trim(),
      image: fd.get('image'),
      linkedProductId: ''
    });
    saveState(); renderHero(); renderAdminPanel();
    showToast('เพิ่มแบนเนอร์ใหม่แล้ว');
  };
}

function renderAdminSettings(container) {
  container.innerHTML = `
    <h3 style="margin-bottom:14px">ตั้งค่าร้านค้า &amp; หมวดหมู่</h3>
    <form id="settingsForm" class="form-grid">
      <div class="form-group">
        <label>ชื่อแบรนด์ร้าน</label>
        <input class="form-control" name="brandName" value="${escapeHtml(state.settings.brandName)}" />
      </div>
      <div class="form-group">
        <label>ข้อความประกาศแถบบนสุด</label>
        <input class="form-control" name="announcement" value="${escapeHtml(state.settings.announcement)}" />
      </div>
      <div class="form-group full">
        <label>หัวข้อแนะนำร้าน (สีแดง)</label>
        <input class="form-control" name="introTitle" value="${escapeHtml(state.settings.introTitle)}" />
      </div>
      <div class="form-group full">
        <label>คำอธิบายร้าน</label>
        <textarea class="form-control" name="introDesc" rows="2">${escapeHtml(state.settings.introDesc)}</textarea>
      </div>
      <div class="form-group">
        <label>หมวดหมู่สินค้า (คั่นด้วยลูกน้ำ)</label>
        <input class="form-control" name="categories" value="${escapeHtml(state.categories.join(', '))}" />
      </div>
      <div class="form-group">
        <label>แท็กสไตล์แถบกลาง (คั่นด้วยลูกน้ำ)</label>
        <input class="form-control" name="styles" value="${escapeHtml(state.styles.join(', '))}" />
      </div>
      <div class="form-group full">
        <button type="submit" class="btn-primary">บันทึกการตั้งค่าร้าน</button>
      </div>
    </form>
  `;

  document.getElementById('settingsForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.settings.brandName = fd.get('brandName').trim() || 'SYFASHION';
    state.settings.announcement = fd.get('announcement').trim();
    state.settings.introTitle = fd.get('introTitle').trim();
    state.settings.introDesc = fd.get('introDesc').trim();
    state.categories = fd.get('categories').split(',').map(s => s.trim()).filter(Boolean);
    state.styles = fd.get('styles').split(',').map(s => s.trim()).filter(Boolean);
    saveState(); renderAll();
    showToast('บันทึกการตั้งค่าร้านเรียบร้อยแล้ว');
  };
}

function renderAdminOrders(container) {
  container.innerHTML = `
    <div class="admin-toolbar">
      <h3>คำสั่งซื้อทั้งหมด (${state.orders.length} รายการ)</h3>
      <button class="btn-danger" id="resetDemoBtn">รีเซ็ตข้อมูลร้านกลับเป็นค่าเริ่มต้น</button>
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>
            <th>รหัส</th>
            <th>ลูกค้า / ที่อยู่</th>
            <th>รายการสินค้า</th>
            <th>ยอดรวม</th>
            <th>สถานะ</th>
          </tr>
        </thead>
        <tbody>
          ${state.orders.map(o => `
            <tr>
              <td><strong>${escapeHtml(o.id)}</strong><div style="font-size:11px;color:var(--text-dim)">${escapeHtml(o.createdAt)}</div></td>
              <td>${escapeHtml(o.customerName)}<div style="font-size:11.5px;color:var(--text-muted)">${escapeHtml(o.phone)} • ${escapeHtml(o.address)}</div></td>
              <td>${o.items.map(i => `${escapeHtml(i.name)} (${escapeHtml(i.size)}) x${i.qty}`).join('<br/>')}</td>
              <td><strong>${formatPrice(o.total)}</strong></td>
              <td>
                <select class="form-control" data-order-status="${o.id}" style="padding:5px 8px;font-size:12px">
                  ${['รอดำเนินการ', 'กำลังจัดส่ง', 'สำเร็จ', 'ยกเลิก'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  container.querySelectorAll('[data-order-status]').forEach(sel => {
    sel.onchange = () => {
      const ord = state.orders.find(o => o.id === sel.dataset.orderStatus);
      if (ord) ord.status = sel.value;
      saveState();
      showToast(`อัปเดตสถานะออเดอร์ ${ord.id} เป็น "${sel.value}"`);
    };
  });

  document.getElementById('resetDemoBtn').onclick = () => {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(DEFAULT_STATE);
    saveState();
    renderAll();
    renderAdminPanel();
    showToast('รีเซ็ตข้อมูลร้านกลับเป็นค่าเริ่มต้นแล้ว');
  };
}

// Helpers & Event Listeners
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initEvents() {
  // Nav filters
  document.querySelectorAll('.nav-link[data-filter]').forEach(btn => {
    btn.onclick = () => {
      activeCategory = btn.dataset.filter;
      renderAll();
    };
  });

  // Search
  document.getElementById('searchInput').oninput = (e) => {
    searchQuery = e.target.value;
    renderProductGrid();
  };

  // Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.onchange = () => {
    document.documentElement.classList.toggle('dark', themeToggle.checked);
  };

  // Hero Arrows
  document.getElementById('heroPrev').onclick = () => {
    heroIndex = (heroIndex - 1 + state.banners.length) % state.banners.length;
    renderHero();
  };
  document.getElementById('heroNext').onclick = () => {
    heroIndex = (heroIndex + 1) % state.banners.length;
    renderHero();
  };

  // Reset filters
  document.getElementById('resetFilterBtn').onclick = () => {
    activeCategory = 'all'; activeStyle = ''; searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderAll();
  };
  document.getElementById('clearFiltersBtn').onclick = () => {
    activeCategory = 'all'; activeStyle = ''; searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderAll();
  };

  document.getElementById('viewLatestBtn').onclick = () => {
    activeCategory = 'all'; activeStyle = '';
    renderAll();
    document.getElementById('productGrid').scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('viewSaleBtn').onclick = () => {
    activeCategory = 'sale';
    renderAll();
    document.getElementById('productGrid').scrollIntoView({ behavior: 'smooth' });
  };

  // Modals
  document.getElementById('openCartBtn').onclick = openCartModal;
  document.getElementById('openAdminBtn').onclick = () => openAdminModal('outfits');
  document.getElementById('footerAdminBtn').onclick = () => openAdminModal('outfits');

  document.getElementById('adminLoginForm').onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('adminUsernameInput').value.trim();
    const pass = document.getElementById('adminPasswordInput').value;
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      isAdminLoggedIn = true;
      sessionStorage.setItem('syfashion_admin_auth', 'true');
      closeModal('adminLoginModal');
      openAdminModal(pendingAdminTab);
      showToast('เข้าสู่ระบบแอดมินสำเร็จ');
    } else {
      document.getElementById('adminLoginError').classList.remove('hidden');
    }
  };

  document.getElementById('adminLogoutBtn').onclick = () => {
    isAdminLoggedIn = false;
    sessionStorage.removeItem('syfashion_admin_auth');
    closeModal('adminModal');
    showToast('ออกจากระบบแอดมินแล้ว');
  };

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.onclick = () => closeModal(btn.dataset.close);
  });

  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.onclick = (e) => {
      if (e.target === bd) bd.classList.add('hidden');
    };
  });

  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.onclick = () => {
      if (tab.dataset.tab === 'form' && activeAdminTab !== 'form') {
        editingProductId = null;
        currentFormImage = PRESET_IMAGES[0];
      }
      activeAdminTab = tab.dataset.tab;
      renderAdminPanel();
    };
  });
}

initEvents();
renderAll();
