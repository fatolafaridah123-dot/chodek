// Chodek - single entry JS (loaded by index/menu/cart/checkout)
// Goal: never crash even if some pages don't contain menu/cart DOM.

const foods = [
  // FAST FOOD
  {
    id: 1,
    name: "Burger",
    price: 2500,
    image: "asset/burger1.jpg",
    category: "Fast Food",
    rating: 4.7,
    reviewCount: 182,
    deliveryMinsMin: 18,
    deliveryMinsMax: 28,
    reviews: [
      "Juicy and hot. Fries were crisp!",
      "Taste is top-notch, will order again.",
      "Great portion for the price.",
    ],
    featured: true,
    topRated: true,
  },
  {
    id: 2,
    name: "French Fries",
    price: 2000,
    image: "asset/frenchfries1.jpg",
    category: "Fast Food",
    rating: 4.5,
    reviewCount: 96,
    deliveryMinsMin: 15,
    deliveryMinsMax: 25,
    reviews: ["Still warm when it arrived.", "Perfect crunch with sauce!"],
    featured: false,
    topRated: false,
  },
  {
    id: 3,
    name: "Pizza",
    price: 5000,
    image: "asset/pizza1.jpg",
    category: "Fast Food",
    rating: 4.6,
    reviewCount: 143,
    deliveryMinsMin: 25,
    deliveryMinsMax: 40,
    reviews: ["Cheesy and well-seasoned.", "Crust was nice and not dry."],
    featured: true,
    topRated: true,
  },
  {
    id: 4,
    name: "Shawarma",
    price: 3500,
    image: "asset/sharwama1.jpg",
    category: "Fast Food",
    rating: 4.4,
    reviewCount: 110,
    deliveryMinsMin: 20,
    deliveryMinsMax: 33,
    reviews: ["Full of flavour, very filling.", "Arrived fast and packed well."],
    featured: false,
    topRated: false,
  },
  {
    id: 5,
    name: "Small Chops",
    price: 3000,
    image: "asset/smallchop1.jpg",
    category: "Fast Food",
    rating: 4.3,
    reviewCount: 74,
    deliveryMinsMin: 22,
    deliveryMinsMax: 35,
    reviews: ["Tastes like freshly fried.", "Nice seasoning, no oiliness."],
    featured: false,
    topRated: false,
  },
  {
    id: 6,
    name: "Chicken Wings",
    price: 4000,
    image: "asset/chickenwings1.jpg",
    category: "Fast Food",
    rating: 4.6,
    reviewCount: 88,
    deliveryMinsMin: 20,
    deliveryMinsMax: 32,
    reviews: ["Crispy wings and spicy sauce.", "Not too salty, perfect!"],
    featured: false,
    topRated: true,
  },
  {
    id: 7,
    name: "Meat Pie",
    price: 1500,
    image: "asset/meatpie1.jpg",
    category: "Fast Food",
    rating: 4.2,
    reviewCount: 51,
    deliveryMinsMin: 14,
    deliveryMinsMax: 23,
    reviews: ["Hot and tasty.", "Filling was good."],
    featured: false,
    topRated: false,
  },
  {
    id: 8,
    name: "Puff Puff",
    price: 1000,
    image: "asset/puffpuff1.jpg",
    category: "Fast Food",
    rating: 4.5,
    reviewCount: 129,
    deliveryMinsMin: 12,
    deliveryMinsMax: 20,
    reviews: ["Soft inside, great crunch outside.", "Sweet just right."],
    featured: true,
    topRated: false,
  },

  // NIGERIAN DISHES
  {
    id: 9,
    name: "Jollof Rice",
    price: 3500,
    image: "asset/jollofrice1.jpg",
    category: "Nigerian",
    rating: 4.8,
    reviewCount: 210,
    deliveryMinsMin: 25,
    deliveryMinsMax: 45,
    reviews: ["Smoky flavour, delicious!", "Portion is generous."],
    featured: true,
    topRated: true,
  },
  {
    id: 10,
    name: "Fried Rice",
    price: 3500,
    image: "asset/friedrice1.jpg",
    category: "Nigerian",
    rating: 4.6,
    reviewCount: 121,
    deliveryMinsMin: 22,
    deliveryMinsMax: 38,
    reviews: ["Nice aroma and not dry.", "Great for lunch."],
    featured: false,
    topRated: false,
  },
  {
    id: 11,
    name: "Rice and Stew",
    price: 3000,
    image: "asset/rice%26stew1.jpg",
    category: "Nigerian",
    rating: 4.4,
    reviewCount: 98,
    deliveryMinsMin: 20,
    deliveryMinsMax: 35,
    reviews: ["Stew was rich and tasty.", "Arrived well packed."],
    featured: false,
    topRated: false,
  },
  {
    id: 12,
    name: "Spaghetti",
    price: 2800,
    image: "asset/spaghetti1.jpg",
    category: "Nigerian",
    rating: 4.3,
    reviewCount: 67,
    deliveryMinsMin: 18,
    deliveryMinsMax: 30,
    reviews: ["Sauce is balanced.", "Tastes like home cooking."],
    featured: false,
    topRated: false,
  },
  {
    id: 13,
    name: "Ewa Agoyin",
    price: 2500,
    image: "asset/ewaagoyin1.jpg",
    category: "Nigerian",
    rating: 4.5,
    reviewCount: 83,
    deliveryMinsMin: 20,
    deliveryMinsMax: 37,
    reviews: ["Very satisfying.", "Sauce is on point."],
    featured: false,
    topRated: true,
  },
  {
    id: 14,
    name: "Pounded Yam and Egusi",
    price: 4500,
    image: "asset/poundedyam%26egusi1.jpg",
    category: "Nigerian",
    rating: 4.7,
    reviewCount: 142,
    deliveryMinsMin: 30,
    deliveryMinsMax: 55,
    reviews: ["Egusi was rich and thick.", "Yam was soft."],
    featured: true,
    topRated: true,
  },
  {
    id: 15,
    name: "Ogbono Soup",
    price: 4000,
    image: "asset/ogbono1.jpg",
    category: "Nigerian",
    rating: 4.6,
    reviewCount: 95,
    deliveryMinsMin: 28,
    deliveryMinsMax: 50,
    reviews: ["Lots of flavour.", "Perfectly seasoned!"],
    featured: false,
    topRated: false,
  },
  {
    id: 16,
    name: "Okra Soup",
    price: 4000,
    image: "asset/okra1.jpg",
    category: "Nigerian",
    rating: 4.4,
    reviewCount: 88,
    deliveryMinsMin: 28,
    deliveryMinsMax: 48,
    reviews: ["Tasty and well portioned.", "Arrived warm."],
    featured: false,
    topRated: false,
  },
  {
    id: 17,
    name: "Amala and Ewedu",
    price: 3500,
    image: "asset/amala%26ewedu1.jpg",
    category: "Nigerian",
    rating: 4.5,
    reviewCount: 111,
    deliveryMinsMin: 25,
    deliveryMinsMax: 45,
    reviews: ["Ewedu was smooth.", "Great blend of flavours."],
    featured: true,
    topRated: false,
  },
  {
    id: 18,
    name: "Gbegiri",
    price: 3000,
    image: "asset/gbegiri1.jpg",
    category: "Nigerian",
    rating: 4.3,
    reviewCount: 60,
    deliveryMinsMin: 22,
    deliveryMinsMax: 40,
    reviews: ["Light and tasty.", "Good for pairing."],
    featured: false,
    topRated: false,
  },
  {
    id: 19,
    name: "Salad",
    price: 2500,
    image: "asset/salad1.jpg",
    category: "Nigerian",
    rating: 4.2,
    reviewCount: 49,
    deliveryMinsMin: 15,
    deliveryMinsMax: 25,
    reviews: ["Fresh and clean taste.", "Nice portion."],
    featured: false,
    topRated: false,
  },

  // INTERCONTINENTAL
  {
    id: 20,
    name: "Pasta",
    price: 4500,
    image: "asset/pasta1.jpg",
    category: "Intercontinental",
    rating: 4.6,
    reviewCount: 82,
    deliveryMinsMin: 25,
    deliveryMinsMax: 45,
    reviews: ["Creamy and flavourful.", "Hot when delivered."],
    featured: false,
    topRated: false,
  },
  {
    id: 21,
    name: "Sandwich",
    price: 2500,
    image: "asset/sandwich1.jpg",
    category: "Intercontinental",
    rating: 4.3,
    reviewCount: 58,
    deliveryMinsMin: 15,
    deliveryMinsMax: 28,
    reviews: ["Filling and tasty.", "Quick delivery."],
    featured: false,
    topRated: false,
  },
  {
    id: 22,
    name: "Steak",
    price: 7000,
    image: "asset/steak1.jpg",
    category: "Intercontinental",
    rating: 4.7,
    reviewCount: 77,
    deliveryMinsMin: 35,
    deliveryMinsMax: 60,
    reviews: ["Tender and well cooked.", "Premium feel."],
    featured: true,
    topRated: true,
  },
  {
    id: 23,
    name: "Tacos",
    price: 5000,
    image: "asset/taco1.jpg",
    category: "Intercontinental",
    rating: 4.5,
    reviewCount: 69,
    deliveryMinsMin: 22,
    deliveryMinsMax: 40,
    reviews: ["Spicy and satisfying.", "Good crunch."],
    featured: false,
    topRated: false,
  },
  {
    id: 24,
    name: "Pancakes",
    price: 3000,
    image: "asset/pancake1.jpg",
    category: "Intercontinental",
    rating: 4.4,
    reviewCount: 53,
    deliveryMinsMin: 18,
    deliveryMinsMax: 33,
    reviews: ["Fluffy pancakes.", "Sweet and filling."],
    featured: false,
    topRated: false,
  },

  // DRINKS & DESSERTS
  {
    id: 25,
    name: "Smoothie",
    price: 2500,
    image: "asset/smoothie1.jpg",
    category: "Drinks & Desserts",
    rating: 4.4,
    reviewCount: 64,
    deliveryMinsMin: 12,
    deliveryMinsMax: 24,
    reviews: ["Nice blend, not too sweet.", "Super refreshing."],
    featured: false,
    topRated: false,
  },
  {
    id: 26,
    name: "Milkshake",
    price: 3000,
    image: "asset/milkshake1.jpg",
    category: "Drinks & Desserts",
    rating: 4.6,
    reviewCount: 91,
    deliveryMinsMin: 15,
    deliveryMinsMax: 28,
    reviews: ["Creamy and thick.", "Great with fries/burgers."],
    featured: false,
    topRated: true,
  },
  {
    id: 27,
    name: "Ice Cream",
    price: 3000,
    image: "asset/icecream1.jpg",
    category: "Drinks & Desserts",
    rating: 4.5,
    reviewCount: 88,
    deliveryMinsMin: 14,
    deliveryMinsMax: 26,
    reviews: ["Still cold, yummy.", "Great portion."],
    featured: false,
    topRated: false,
  },
  {
    id: 28,
    name: "Drink",
    price: 2000,
    image: "asset/drink1.jpg",
    category: "Drinks & Desserts",
    rating: 4.2,
    reviewCount: 45,
    deliveryMinsMin: 10,
    deliveryMinsMax: 20,
    reviews: ["Cold and fresh.", "Good add-on."],
    featured: false,
    topRated: false,
  },
  {
    id: 29,
    name: "Water",
    price: 1500,
    image: "asset/water1.jpg",
    category: "Drinks & Desserts",
    rating: 4.1,
    reviewCount: 40,
    deliveryMinsMin: 10,
    deliveryMinsMax: 20,
    reviews: ["Quick and neat packing."],
    featured: false,
    topRated: false,
  },
  {
    id: 30,
    name: "Coffee",
    price: 2500,
    image: "asset/coffee1.jpg",
    category: "Drinks & Desserts",
    rating: 4.3,
    reviewCount: 52,
    deliveryMinsMin: 12,
    deliveryMinsMax: 25,
    reviews: ["Great aroma.", "Tastes strong."],
    featured: true,
    topRated: false,
  },
];

function safeCreateIcons() {
  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  } catch (e) {
    console.warn('Lucide icon load warning:', e);
  }
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('chodek_favorites')) || [];
  } catch {
    return [];
  }
}

function toggleFavorite(foodId) {
  const favorites = getFavorites();
  const index = favorites.indexOf(foodId);
  const food = foods.find(f => f.id === foodId);
  if (index === -1) {
    favorites.push(foodId);
    showPopup(`${food ? food.name : 'Food'} added to favorites.`);
  } else {
    favorites.splice(index, 1);
    showPopup(`${food ? food.name : 'Food'} removed from favorites.`);
  }
  try {
    localStorage.setItem('chodek_favorites', JSON.stringify(favorites));
  } catch {}
  const hearts = document.querySelectorAll(`.fav-heart[data-food-id="${foodId}"]`);
  hearts.forEach(btn => {
    const isFav = favorites.includes(foodId);
    btn.innerHTML = isFav ? '<i data-lucide="heart" style="fill: #ff453a; stroke: #ff453a;" aria-hidden="true"></i>' : '<i data-lucide="heart" aria-hidden="true"></i>';
  });
  safeCreateIcons();
}

function getMenuContainer() {
  return document.getElementById("foodlist") || document.getElementById("foodList");
}

function getMenuRootForSync() {
  // menu page uses #foodList (capital F) but some earlier code used #foodlist.
  return getMenuContainer();
}


function safeLoadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
}

function safeSaveCart(cart) {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch {
    // ignore
  }
}

function normalizeCategory(val) {
  return String(val || '').trim();
}

function getSelectedCategory() {
  const urlCategory = new URLSearchParams(window.location.search).get('category');
  if (urlCategory) return normalizeCategory(urlCategory);

  const active = document.querySelector(".category-filter[aria-pressed='true']");
  return normalizeCategory(active?.dataset?.category) || "All";
}


function getSelectedSearchQuery() {
  const q = new URLSearchParams(window.location.search).get('q');
  return q ? String(q) : '';
}

function formatDelivery(food) {
  const min = Number(food.deliveryMinsMin);
  const max = Number(food.deliveryMinsMax);
  if (Number.isFinite(min) && Number.isFinite(max) && min > 0 && max >= min) {
    return `${min}-${max} mins`;
  }
  return 'Delivery soon';
}

function formatRating(food) {
  const rating = Number(food.rating);
  const reviewCount = Number(food.reviewCount);
  const r = Number.isFinite(rating) ? rating.toFixed(1) : '0.0';
  const c = Number.isFinite(reviewCount) ? reviewCount : 0;
  return { ratingText: r, reviewCount: c };
}

// Reviews modal (safe on any page)
function ensureReviewsModal() {
  let modal = document.getElementById('reviewsModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'reviewsModal';
  modal.style.display = 'none';
  modal.innerHTML = `
    <div class="reviews-backdrop" aria-hidden="true"></div>
    <div class="reviews-sheet" role="dialog" aria-modal="true" aria-labelledby="reviewsTitle">
      <button type="button" class="reviews-close" aria-label="Close" data-close-reviews="true">Close</button>
      <h3 id="reviewsTitle" class="reviews-title">Customer Reviews</h3>
      <div id="reviewsMeta" class="reviews-meta" aria-live="polite"></div>
      <div id="reviewsList" class="reviews-list"></div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('.reviews-close');
  const backdrop = modal.querySelector('.reviews-backdrop');

  const close = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  };

  if (backdrop) backdrop.addEventListener('click', close);
  if (closeBtn) closeBtn.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display !== 'none') close();
  });

  return modal;
}

function openReviewsModal(foodId) {
  const food = foods.find((f) => f.id === foodId);
  if (!food) return;

  const modal = ensureReviewsModal();
  const meta = document.getElementById('reviewsMeta');
  const list = document.getElementById('reviewsList');
  const title = document.getElementById('reviewsTitle');

  if (title) title.textContent = `Reviews: ${food.name}`;

  const { ratingText, reviewCount } = formatRating(food);
  if (meta) {
    meta.innerHTML = `
      <div class="reviews-badges">
        <span class="badge">${ratingText} rating</span>
        <span class="badge">(${reviewCount}) reviews</span>
        <span class="badge">${formatDelivery(food)}</span>
      </div>
    `;
  }

  const reviews = Array.isArray(food.reviews) ? food.reviews : [];
  if (list) {
    if (reviews.length === 0) {
      list.innerHTML = '<p class="reviews-empty">No reviews yet.</p>';
    } else {
      list.innerHTML = reviews
        .slice(0, 6)
        .map(
          (txt, idx) => `
    <div class="review-item">
              <div class="review-stars"><i data-lucide="star" aria-hidden="true"></i></div>
              <p class="review-text">${escapeHtml(String(txt))}</p>
            </div>
          `
        )
        .join('');
    }
  }

  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  safeCreateIcons();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '&#039;');
}

// Update Cart Navigation Badge (Premium UX)
function updateCartBadge() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  const cartLink = Array.from(navLinks.querySelectorAll('a')).find((l) => {
    const href = l.getAttribute('href') || '';
    return href.includes('cart.html');
  });

  if (!cartLink) return;

  const cart = safeLoadCart();
  const count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  const oldBadge = cartLink.querySelector('.cart-badge');
  if (oldBadge) oldBadge.remove();

  if (count > 0) {
    const badge = document.createElement('span');
    badge.className = 'cart-badge';
    badge.textContent = ` (${count})`;
    badge.style.color = '#ffb703';
    badge.style.fontWeight = 'bold';
    badge.style.fontSize = '12px';
    cartLink.appendChild(badge);
  }
}

// Theme toggle removed (dark mode icon)
function injectThemeToggle() {
  // Intentionally left blank.
}


function renderCartPage() {
  const cart = safeLoadCart();
  const cartSection = document.querySelector('.cart');
  if (!cartSection) return;

  const totalEl = document.getElementById('totalprice');

  if (!cart || cart.length === 0) {
    if (totalEl) totalEl.textContent = 'Total: ₦0';
    cartSection.innerHTML = `
      <h2>Your Cart is Empty</h2>
      <p>Looks like you haven't added anything to your cart yet.</p>
      <a href="menu.html" class="btn cta-like">Browse Menu</a>
    `;
    return;
  }

  const total = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
  if (totalEl) totalEl.textContent = `Total: ₦${total.toLocaleString()}`;

  const lines = cart
    .map((item) => {
      const qty = Number(item.quantity) || 0;
      return `
        <div class="cart-item" data-cart-id="${item.id}" style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(11, 18, 32, 0.08); padding: 12px 0;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <img class="cart-item-image" src="${item.image}" alt="${item.name}" loading="lazy" style="width: 60px; height: 60px; border-radius: 12px; object-fit: cover;" />
            <div class="cart-item-info">
              <h3 class="cart-item-name" style="margin: 0 0 4px; font-size: 16px;">${item.name}</h3>
              <p class="cart-item-price" style="margin: 0; font-weight: bold; color: var(--primary-2);">₦${item.price.toLocaleString()} × ${qty}</p>
            </div>
          </div>
            <div class="cart-item-controls">
            <button type="button" class="cart-qty-btn minus" data-action="minus" data-food-id="${item.id}" style="border-radius: 50%; border: 1px solid #ccc; cursor: pointer;">−</button>
            <span class="cart-qty" id="cart-qty-${item.id}" style="font-weight: bold; font-size: 16px; min-width: 20px; text-align: center;">${qty}</span>
            <button type="button" class="cart-qty-btn plus" data-action="plus" data-food-id="${item.id}" style="border-radius: 50%; border: 1px solid #ccc; cursor: pointer;">+</button>
            <button type="button" class="cart-remove" data-action="remove" data-food-id="${item.id}" style="background: rgba(239, 68, 68, 0.1); color: #ef4444; border: none; cursor: pointer; font-size: 12px; font-weight: bold;">Remove</button>
          </div>
        </div>
      `;
    })
    .join('');

  cartSection.innerHTML = `
    <h2>Your Cart</h2>
    <p class="cart-subtitle">Review items and adjust quantities.</p>
    <div class="cart-items" style="margin-bottom: 20px;">${lines}</div>
    <div class="cart-actions" style="display: flex; gap: 14px; align-items: center; justify-content: space-between;">
      <a href="menu.html" class="btn cta-like">Add more</a>
      <a href="checkout.html" class="btn cta-like">Checkout</a>
    </div>
  `;
  safeCreateIcons();
}

function attachCartBehaviors() {
  const cartSection = document.querySelector('.cart');
  if (!cartSection) return;

  cartSection.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const foodId = parseInt(btn.getAttribute('data-food-id'), 10);
    if (!Number.isFinite(foodId)) return;

    const action = btn.getAttribute('data-action');

    const cart = safeLoadCart();
    const item = cart.find((x) => x.id === foodId);
    if (!item) return;

    if (action === 'plus') item.quantity = (Number(item.quantity) || 0) + 1;
    if (action === 'minus') item.quantity = Math.max(0, (Number(item.quantity) || 0) - 1);
    if (action === 'remove') item.quantity = 0;

    if ((Number(item.quantity) || 0) === 0) {
      const idx = cart.findIndex((x) => x.id === foodId);
      if (idx !== -1) cart.splice(idx, 1);
    }

    safeSaveCart(cart);
    renderCartPage();
    updateCartBadge();
  });
}

function renderMenu(filteredFoods = foods) {
  const foodlist = getMenuContainer();
  if (!foodlist) return;

  foodlist.innerHTML = '';
  const frag = document.createDocumentFragment();
  const cart = safeLoadCart();

  for (const food of filteredFoods) {
    const div = document.createElement('div');
    div.className = 'food';
    div.style.position = 'relative';

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'fav-heart';
    favBtn.setAttribute('data-food-id', food.id);
    favBtn.style.position = 'absolute';
    favBtn.style.top = '22px';
    favBtn.style.right = '22px';
    favBtn.style.background = 'rgba(255, 255, 255, 0.85)';
    favBtn.style.border = 'none';
    favBtn.style.borderRadius = '50%';
    favBtn.style.width = '36px';
    favBtn.style.height = '36px';
    favBtn.style.display = 'flex';
    favBtn.style.alignItems = 'center';
    favBtn.style.justifyContent = 'center';
    favBtn.style.cursor = 'pointer';
    favBtn.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
    favBtn.style.zIndex = '3';
    favBtn.style.transition = 'transform 0.2s';
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(food.id);
    });
    const isFav = getFavorites().includes(food.id);
    favBtn.innerHTML = isFav ? '<i data-lucide="heart" style="fill: #ff453a; stroke: #ff453a;" aria-hidden="true"></i>' : '<i data-lucide="heart" aria-hidden="true"></i>';
    div.appendChild(favBtn);

    const img = document.createElement('img');
    img.className = 'food-image';
    img.alt = food.name;
    img.loading = 'lazy';
    img.src = food.image;

    // badges
    const badgesRow = document.createElement('div');
    badgesRow.className = 'food-badges';
    badgesRow.setAttribute('aria-hidden','true');


    if (food.featured) {
      const b = document.createElement('span');
      b.className = 'food-badge best-seller';
      b.textContent = 'Best Seller';
      badgesRow.appendChild(b);
    }
    if (food.topRated) {
      const b = document.createElement('span');
      b.className = 'food-badge trending';
      b.textContent = 'Trending';
      badgesRow.appendChild(b);
    }

    if (badgesRow.children.length) {
      // ensure position via CSS
      badgesRow.setAttribute('aria-label', 'Highlights');
    } else {
      badgesRow.style.display = 'none';
    }



    img.addEventListener('error', () => {
      console.error('Image failed to load:', food.image, '(food id:', food.id + ')');
    });

    const h3 = document.createElement('h3');
    h3.className = 'food-name';
    h3.textContent = food.name;

    const p = document.createElement('p');
    p.className = 'food-price';
    p.textContent = `₦${food.price.toLocaleString()}`;

    const meta = document.createElement('div');
    meta.className = 'food-meta';

    const { ratingText, reviewCount } = formatRating(food);

    const ratingEl = document.createElement('div');
    ratingEl.className = 'food-meta-line';
    ratingEl.innerHTML = `<i data-lucide="star" class="inline-icon" aria-hidden="true"></i> <span class="rating-value">${ratingText}</span> <span class="review-count">(${reviewCount})</span>`;

    const deliveryEl = document.createElement('div');
    deliveryEl.className = 'food-meta-line';
    deliveryEl.innerHTML = `<i data-lucide="clock" class="inline-icon" aria-hidden="true"></i> ${formatDelivery(food)}`;


    meta.appendChild(ratingEl);
    meta.appendChild(deliveryEl);

    const reviewsBtn = document.createElement('button');
    reviewsBtn.type = 'button';
    reviewsBtn.className = 'reviews-btn';
    reviewsBtn.textContent = 'Read Reviews';
    reviewsBtn.addEventListener('click', () => openReviewsModal(food.id));

    const controls = document.createElement('div');
    controls.className = 'cart-controls';

    const minusBtn = document.createElement('button');
    minusBtn.className = 'quantity-btn minus';
    minusBtn.textContent = '−';

    const qtySpan = document.createElement('span');
    qtySpan.id = `qty-${food.id}`;

    const cartItem = cart.find((item) => item.id === food.id);
    qtySpan.textContent = cartItem ? cartItem.quantity : '0';

    const plusBtn = document.createElement('button');
    plusBtn.className = 'quantity-btn plus';
    plusBtn.textContent = '+';

    plusBtn.addEventListener('click', () => increaseQuantity(food.id));
    minusBtn.addEventListener('click', () => decreaseQuantity(food.id));

    controls.appendChild(minusBtn);
    controls.appendChild(qtySpan);
    controls.appendChild(plusBtn);

    div.appendChild(img);
    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(meta);
    div.appendChild(reviewsBtn);
    div.appendChild(controls);

    frag.appendChild(div);
  }

  foodlist.appendChild(frag);
  safeCreateIcons();
}

function attachCategoryFilterHandlers() {
  const buttons = document.querySelectorAll('.category-filter');
  if (!buttons || buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      applyFiltersAndRender();
    });
  });
}

function applyFiltersAndRender() {
  const searchEl = document.getElementById('searchInput');
  const urlQ = getSelectedSearchQuery();

  if (searchEl && urlQ) {
    searchEl.value = urlQ;
  }

  const searchValue = String(searchEl?.value || urlQ || '').toLowerCase();
  const selectedCategory = getSelectedCategory();

  const filtered = foods.filter((food) => {
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    const matchesSearch = !searchValue || food.name.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  renderMenu(filtered);
}

function renderFeaturedAndTopRated() {
  const featuredHost = document.getElementById('featuredHost');
  if (featuredHost) {
    const featured = foods.filter((f) => f.featured);
    featuredHost.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'featured-grid';

    featured.slice(0, 10).forEach((food) => {
      wrap.appendChild(renderMiniFoodCard(food));
    });

    featuredHost.appendChild(wrap);
  }

  const topRatedHost = document.getElementById('topRatedHost');
  if (topRatedHost) {
    const topRated = foods.filter((f) => f.topRated);
    topRatedHost.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'featured-grid';

    topRated
      .slice()
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 10)
      .forEach((food) => {
        wrap.appendChild(renderMiniFoodCard(food));
      });

    topRatedHost.appendChild(wrap);
  }
  safeCreateIcons();
}

function renderMiniFoodCard(food) {
  const card = document.createElement('div');
  card.className = 'mini-food';

  const img = document.createElement('img');
  img.src = food.image;
  img.alt = food.name;
  img.loading = 'lazy';
  img.className = 'mini-food-img';

  const name = document.createElement('div');
  name.className = 'mini-food-name';
  name.textContent = food.name;

  const { ratingText, reviewCount } = formatRating(food);
  const meta = document.createElement('div');
  meta.className = 'mini-food-meta';
  meta.innerHTML = `<span class="rating-value">${ratingText}</span> <span class="muted">(${reviewCount})</span> · ${formatDelivery(food)}`;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mini-food-reviews';
  btn.textContent = 'Reviews';
  btn.addEventListener('click', () => openReviewsModal(food.id));

  // quick add
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'mini-food-add';
  add.textContent = 'Add to Cart';
  add.addEventListener('click', () => {
    increaseQuantity(food.id);
    showPopup(`${food.name} added to cart.`);
  });

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(meta);
  card.appendChild(btn);
  card.appendChild(add);
  return card;
}

function syncMenuCategoryUIFromUrl() {
  const urlCategory = new URLSearchParams(window.location.search).get('category');
  const normalized = normalizeCategory(urlCategory);

  if (!urlCategory) return;

  const buttons = document.querySelectorAll('.category-filter');
  if (!buttons || buttons.length === 0) return;

  buttons.forEach((b) => {
    const btnCat = normalizeCategory(b?.dataset?.category);
    const isMatch = btnCat === normalized;
    b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
  });
}

function wireMenuSliderToFilters() {
  const slider = document.querySelector('.menu-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.menu-slide[data-feature-id]');
  if (!slides || slides.length === 0) return;

  slides.forEach((slide) => {
    slide.style.cursor = 'pointer';
    slide.addEventListener('click', () => {
      const foodId = parseInt(slide.getAttribute('data-feature-id'), 10);
      const food = foods.find((f) => f.id === foodId);
      if (!food) return;

      const url = new URL(window.location.href);
      url.searchParams.set('q', food.name);
      url.searchParams.delete('category');
      window.location.href = url.toString();
    });
  });
}

function init() {
  // Sync page-loader dismissal
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 250);
    }, 400);
  }

  // If this page is cart, render cart UI instead of menu.
  const cartRoot = document.querySelector('.cart');
  if (cartRoot) {
    renderCartPage();
    attachCartBehaviors();
    return;
  }

  // Index page: optional featured/top-rated
  renderFeaturedAndTopRated();

  // Menu page
  syncMenuCategoryUIFromUrl();
  attachCategoryFilterHandlers();
  wireMenuSliderToFilters();
  applyFiltersAndRender();
  safeCreateIcons();
}


function increaseQuantity(foodId) {
  const cart = safeLoadCart();
  const foodItem = foods.find((f) => f.id === foodId);
  if (!foodItem) return;

  let cartItem = cart.find((item) => item.id === foodId);
  if (cartItem) {
    cartItem.quantity = (Number(cartItem.quantity) || 0) + 1;
  } else {
    cartItem = { ...foodItem, quantity: 1 };
    cart.push(cartItem);
  }

  safeSaveCart(cart);

  const el = document.getElementById(`qty-${foodId}`);
  if (el) el.textContent = cartItem.quantity;

  updateCartBadge();
}

function decreaseQuantity(foodId) {
  const cart = safeLoadCart();
  const idx = cart.findIndex((item) => item.id === foodId);
  if (idx === -1) return;

  const cartItem = cart[idx];
  cartItem.quantity = (Number(cartItem.quantity) || 0) - 1;

  if (cartItem.quantity <= 0) {
    cart.splice(idx, 1);
  }

  safeSaveCart(cart);

  const el = document.getElementById(`qty-${foodId}`);
  if (el) {
    const newQty = cart.find((x) => x.id === foodId)?.quantity || 0;
    el.textContent = newQty;
  }

  updateCartBadge();
}

function showPopup(message) {
  const oldPopup = document.querySelector('.popup');
  if (oldPopup) oldPopup.remove();

  const popup = document.createElement('div');
  popup.className = 'popup';
  popup.textContent = message;
  document.body.appendChild(popup);
  setTimeout(() => {
    popup.remove();
  }, 2000);
}

// Checkout Form handling
let currentDiscountPercentage = 0;
let currentDiscountAmount = 0;

function renderCheckoutSummary() {
  const orderSummary = document.querySelector('.order-summary');
  if (!orderSummary) return;

  const cart = safeLoadCart();
  if (!cart || cart.length === 0) {
    orderSummary.innerHTML = `
      <h2>Order Summary</h2>
      <p>Your cart is empty. <a href="menu.html" style="color: var(--primary-2);">Browse our menu</a> to get started.</p>
    `;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);

  let discount = 0;
  if (currentDiscountPercentage > 0) {
    discount = subtotal * (currentDiscountPercentage / 100);
  } else if (currentDiscountAmount > 0) {
    discount = Math.min(subtotal, currentDiscountAmount);
  }

  const deliveryFee = subtotal >= 5000 ? 0 : 500;
  const tax = Math.round((subtotal - discount) * 0.075);
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee + tax);

  const listRows = cart
    .map(
      (item) => `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px;">
        <span style="opacity: 0.9;">${item.name} <span style="font-weight:bold; color:var(--primary-2);">x ${item.quantity}</span></span>
        <span style="font-weight: 700;">₦${(item.price * item.quantity).toLocaleString()}</span>
      </div>
    `
    )
    .join('');

  orderSummary.innerHTML = `
    <h2>Order Receipt</h2>
    <div style="border-bottom: 1px dashed rgba(11, 18, 32, 0.15); padding-bottom: 12px; margin-bottom: 12px;">
      ${listRows}
    </div>
    <div style="display: flex; flex-direction: column; gap: 8px; font-size: 14px; border-bottom: 1px dashed rgba(11, 18, 32, 0.15); padding-bottom: 12px; margin-bottom: 12px;">
      <div style="display: flex; justify-content: space-between;">
        <span>Subtotal</span>
        <span>₦${subtotal.toLocaleString()}</span>
      </div>
      ${discount > 0 ? `
      <div style="display: flex; justify-content: space-between; color: #10b981; font-weight: bold;">
        <span>Discount Applied</span>
        <span>-₦${discount.toLocaleString()}</span>
      </div>` : ''}
      <div style="display: flex; justify-content: space-between;">
        <span>Delivery Fee</span>
        <span>${deliveryFee === 0 ? '<span style="color: #10b981; font-weight: bold;">FREE</span>' : `₦${deliveryFee.toLocaleString()}`}</span>
      </div>
      <div style="display: flex; justify-content: space-between;">
        <span>Local Taxes (7.5%)</span>
        <span>₦${tax.toLocaleString()}</span>
      </div>
    </div>
    <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 18px; color: var(--primary-2);">
      <span>Grand Total</span>
      <span id="order-total">₦${grandTotal.toLocaleString()}</span>
    </div>
  `;
}

function handlePromoCode() {
  const applyBtn = document.getElementById('applyPromoBtn');
  const promoInput = document.getElementById('promoCode');
  const promoStatus = document.getElementById('promoStatus');
  if (!applyBtn || !promoInput) return;

  applyBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (code === 'CHODEK20') {
      currentDiscountPercentage = 20;
      currentDiscountAmount = 0;
          promoStatus.textContent = "Promo Code 'CHODEK20' (20% Off) applied successfully.";
      promoStatus.style.color = '#10b981';
    } else if (code === 'FREEFOOD') {
      currentDiscountPercentage = 0;
      currentDiscountAmount = 1000;
          promoStatus.textContent = "Promo Code 'FREEFOOD' (₦1,000 Off) applied successfully.";
      promoStatus.style.color = '#10b981';
    } else {
      currentDiscountPercentage = 0;
      currentDiscountAmount = 0;
      promoStatus.textContent = "Invalid Promo Code. Try 'CHODEK20' or 'FREEFOOD'.";
      promoStatus.style.color = '#ef4444';
    }
    renderCheckoutSummary();
  });
}

function validateLuhn(num) {
  const digits = String(num).replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let val = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      val *= 2;
      if (val > 9) val -= 9;
    }
    sum += val;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function initUIBehaviors() {
  // Hide navbar on scroll down, show on scroll up
  (function () {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollY = window.scrollY || 0;
    const hideAfter = 40; // px
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY || 0;
      const delta = currentY - lastScrollY;

      if (currentY > hideAfter && delta > 0) {
        navbar.classList.add('is-hidden');
        navbar.classList.remove('is-visible');
      } else {
        navbar.classList.remove('is-hidden');
        navbar.classList.add('is-visible');
      }

      lastScrollY = currentY;
      ticking = false;
    };

    // Ensure visible on load
    navbar.classList.add('is-visible');

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
  })();
  // injectThemeToggle(); // Dark mode icon removed
  updateCartBadge();


  // Mobile nav toggle
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('is-open');
      navLinks.classList.toggle('is-open', !isOpen);
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    navLinks.addEventListener('click', (e) => {
      const target = e.target;
      if (target && target.tagName === 'A') {
        closeNav();
      }
    });

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);

    function closeNav() {
      const isOpen = navLinks.classList.contains('is-open');
      if (!isOpen) return;
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function onDocClick(e) {
      if (!navLinks.classList.contains('is-open')) return;
      const clickedInsideNav = navLinks.contains(e.target);
      const clickedToggle = toggleBtn.contains(e.target);
      if (!clickedInsideNav && !clickedToggle) closeNav();
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') closeNav();
    }
  }

  // Checkout Form
  const checkoutForm = document.querySelector('.checkout form');
  if (checkoutForm) {
    renderCheckoutSummary();
    handlePromoCode();

    // Use Live GPS Location
    const useLocationBtn = document.getElementById('useLocationBtn');
    if (useLocationBtn) {
      useLocationBtn.addEventListener('click', () => {
        const addrTextarea = document.getElementById('address');
        if (!addrTextarea) return;

        useLocationBtn.disabled = true;
        useLocationBtn.textContent = 'Fetching GPS location...';

        if (!navigator.geolocation) {
          addrTextarea.value = 'GPS Location not supported in this browser.';
          useLocationBtn.disabled = false;
          useLocationBtn.textContent = 'Use Live GPS Location';
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude.toFixed(6);
            const lng = position.coords.longitude.toFixed(6);
            const accuracy = Math.round(position.coords.accuracy);
            addrTextarea.value = `GPS Coordinate Address: (${lat}, ${lng}) with accuracy ±${accuracy}m`;
            useLocationBtn.disabled = false;
            useLocationBtn.textContent = 'Location loaded';
            setTimeout(() => {
              useLocationBtn.textContent = 'Use Live GPS Location';
            }, 3000);
          },
          (error) => {
            addrTextarea.value = 'Failed to load live GPS coordinates: ' + error.message;
            useLocationBtn.disabled = false;
            useLocationBtn.textContent = 'Try again';
          },
          { enableHighAccuracy: true, timeout: 8000 }
        );
      });
    }

    // Card formatting
    const cardInput = document.getElementById('cardNumber');
    if (cardInput) {
      cardInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 16) val = val.substring(0, 16);
        const parts = [];
        for (let i = 0; i < val.length; i += 4) parts.push(val.substring(i, i + 4));
        e.target.value = parts.join(' ');
      });
    }

    const expiryInput = document.getElementById('cardExpiry');
    if (expiryInput) {
      expiryInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 4) val = val.substring(0, 4);
        if (val.length > 2) e.target.value = val.substring(0, 2) + '/' + val.substring(2);
        else e.target.value = val;
      });
    }

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const oldAlert = document.getElementById('paymentErrorAlert');
      if (oldAlert) oldAlert.remove();

      const nameVal = document.getElementById('name')?.value.trim();
      const phoneVal = document.getElementById('phone_number')?.value.trim();
      const addrVal = document.getElementById('address')?.value.trim();

      if (!nameVal || !phoneVal || !addrVal) {
          alert('Please fill in all standard checkout details.');
        return;
      }

      const cardNum = document.getElementById('cardNumber')?.value.replace(/\s/g, '');
      const cardExp = document.getElementById('cardExpiry')?.value.trim();
      const cardCvv = document.getElementById('cardCvv')?.value.trim();

      const errorAlert = document.createElement('div');
      errorAlert.id = 'paymentErrorAlert';
      errorAlert.style.background = 'rgba(239, 68, 68, 0.1)';
      errorAlert.style.border = '1px solid #ef4444';
      errorAlert.style.color = '#ef4444';
      errorAlert.style.borderRadius = '12px';
      errorAlert.style.padding = '14px';
      errorAlert.style.marginBottom = '15px';
      errorAlert.style.fontWeight = 'bold';
      errorAlert.style.fontSize = '14px';

      if (!cardNum || cardNum.length < 13 || !validateLuhn(cardNum)) {
        errorAlert.textContent = 'Invalid Credit Card Number. Please enter a valid card.';
        checkoutForm.insertBefore(errorAlert, checkoutForm.firstChild);
        window.scrollTo({ top: checkoutForm.offsetTop - 40, behavior: 'smooth' });
        return;
      }

      const expRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
      if (!cardExp || !expRegex.test(cardExp)) {
        errorAlert.textContent = 'Invalid Expiry Date format. Use MM/YY.';
        checkoutForm.insertBefore(errorAlert, checkoutForm.firstChild);
        return;
      }

      if (!cardCvv || cardCvv.length < 3 || cardCvv.length > 4) {
        errorAlert.textContent = 'Invalid CVV. Must be 3 or 4 digits.';
        checkoutForm.insertBefore(errorAlert, checkoutForm.firstChild);
        return;
      }

      const submitBtn = checkoutForm.querySelector("button[type='submit']") || checkoutForm.querySelector('button');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.textContent = 'Placing order securely...';
      }

      try {
        localStorage.setItem('chodek_order_active', 'true');
        localStorage.setItem('chodek_order_placed_time', String(Date.now()));
        const riderSelect = document.getElementById('riderSelect');
        if (riderSelect) localStorage.setItem('chodek_assigned_rider', riderSelect.value);
      } catch {}

      const successOverlay = document.createElement('div');
      successOverlay.className = 'page-loader';
      successOverlay.style.background = 'rgba(15, 23, 42, 0.85)';
      successOverlay.innerHTML = `
        <div class="loader-card" style="padding: 34px 24px;">
          <div style="font-size: 60px; margin-bottom: 12px; animation: popy 0.6s ease-out both;">Done</div>
          <h2 style="margin: 0 0 10px; color: #10b981;">Order Confirmed!</h2>
        <p style="margin: 0 0 20px; font-size: 14px; opacity: 0.9; color: var(--text);">Your payment was encrypted and processed successfully. Redirecting you to track your rider...</p>
          <div class="loader-bar" style="width: 100%;"></div>
        </div>
      `;
      document.body.appendChild(successOverlay);

      setTimeout(() => {
        try {
          localStorage.removeItem('cart');
        } catch {}
        window.location.href = 'index.html';
      }, 2000);
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    init();
    initUIBehaviors();
  });
} else {
  init();
  initUIBehaviors();
}

const searchInput = document.getElementById('searchInput');
if (searchInput) {
  let searchDebounceTimer = null;
  searchInput.addEventListener('input', () => {
    if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      applyFiltersAndRender();
    }, 220);
  });
}


// 2D Vector-Animated City Map for Rider Tracking
function startDeliveryMapAnimation(canvas) {
  const ctx = canvas.getContext('2d');
  let progress = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(40, 150);
    ctx.lineTo(220, 150);
    ctx.lineTo(220, 70);
    ctx.lineTo(380, 70);
    ctx.lineTo(380, 220);
    ctx.lineTo(540, 220);
    ctx.lineTo(540, 150);
    ctx.stroke();

    ctx.strokeStyle = document.body.getAttribute('data-theme') === 'dark' ? '#1e293b' : '#cbd5e1';
    ctx.lineWidth = 12;
    ctx.stroke();

    const progressEl = document.getElementById('progress');
    if (progressEl) {
      const match = progressEl.style.width.match(/(\d+)%/);
      if (match) progress = parseInt(match[1], 10) / 100;
    }

    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(80, 150);
    ctx.lineTo(220, 150);
    ctx.lineTo(220, 70);
    ctx.lineTo(380, 70);
    ctx.lineTo(380, 220);
    ctx.lineTo(500, 220);
    ctx.stroke();
    ctx.setLineDash([]);

    const points = [
      { x: 80, y: 150 },
      { x: 220, y: 150 },
      { x: 220, y: 70 },
      { x: 380, y: 70 },
      { x: 380, y: 220 },
      { x: 500, y: 220 },
    ];

    let riderX = points[0].x;
    let riderY = points[0].y;
    let angle = 0;

    if (progress > 0) {
      const targetDist = progress * 650;
      let currentDist = 0;
      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        if (currentDist + len >= targetDist) {
          const ratio = (targetDist - currentDist) / len;
          riderX = p1.x + dx * ratio;
          riderY = p1.y + dy * ratio;
          angle = Math.atan2(dy, dx);
          break;
        }
        currentDist += len;
      }
    }

    ctx.fillStyle = '#ff6b00';
    ctx.beginPath();
    ctx.arc(80, 150, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '11px sans-serif';
    // icon removed
    ctx.fillText('Kitchen', 73, 154);
    ctx.fillStyle = document.body.getAttribute('data-theme') === 'dark' ? '#f1f5f9' : '#0f172a';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('Chodek Kitchen', 40, 128);

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(500, 220, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText('Home', 493, 224);
    ctx.fillStyle = document.body.getAttribute('data-theme') === 'dark' ? '#f1f5f9' : '#0f172a';
    ctx.fillText('Your Home', 472, 198);

    ctx.save();
    ctx.translate(riderX, riderY);
    ctx.rotate(angle);
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '13px sans-serif';
    ctx.rotate(-angle);
    ctx.fillText('Rider', -9, 4);
    ctx.restore();

    ctx.fillStyle = document.body.getAttribute('data-theme') === 'dark' ? '#f1f5f9' : '#0f172a';
    ctx.font = 'bold 9px sans-serif';
    const assignedRider = localStorage.getItem('chodek_assigned_rider') || 'Emeka';
    ctx.fillText(assignedRider, riderX - 12, riderY - 22);

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// Rider tracking UI + live location
(function riderTrackingInit() {
  const progressEl = document.getElementById('progress');
  const riderStatusEl = document.getElementById('riderStatus');
  const locationEl = document.getElementById('location');
  const locationHintEl = document.getElementById('locationHint');

  const trackingCard = document.querySelector('.tracking-card');
  if (trackingCard) {
    const isOrderActive = localStorage.getItem('chodek_order_active');
    if (!isOrderActive) {
      trackingCard.style.display = 'none';
    } else {
      trackingCard.style.display = 'block';
      if (riderStatusEl) {
        const bookedRider = localStorage.getItem('chodek_assigned_rider') || 'Emeka';
        riderStatusEl.textContent = `${bookedRider} is picking up your order....`;
      }

      if (!document.getElementById('deliveryMap')) {
        const canvas = document.createElement('canvas');
        canvas.id = 'deliveryMap';
        canvas.width = 600;
        canvas.height = 300;
        canvas.style.width = '100%';
        canvas.style.height = '160px';
        canvas.style.borderRadius = '14px';
        canvas.style.marginTop = '15px';
        canvas.style.marginBottom = '15px';
        canvas.style.background = document.body.getAttribute('data-theme') === 'dark' ? '#0f172a' : '#f1f5f9';
        canvas.style.border = '1px solid rgba(15, 23, 42, 0.08)';

        const locBox = trackingCard.querySelector('.location-box');
        if (locBox) trackingCard.insertBefore(canvas, locBox);
        else trackingCard.appendChild(canvas);

        startDeliveryMapAnimation(canvas);
      }
    }
  }

  if (progressEl && riderStatusEl) {
    const placedTimeRaw = localStorage.getItem('chodek_order_placed_time');
    const placedTime = placedTimeRaw ? Number(placedTimeRaw) : NaN;

    // Simulate a delivery timeline like Glovo: pick-up then on-the-way then delivered.
    // Total simulated time: 12 minutes. (Already keeps current UI styling unchanged.)
    const TOTAL_MS = 12 * 60 * 1000;
    const PICKUP_AT = 0.30; // 30%
    const EN_ROUTE_AT = 0.60; // 60%

    const start = Number.isFinite(placedTime) ? placedTime : Date.now();

    const updateFromElapsed = () => {
      const elapsed = Date.now() - start;
      const width = Math.max(0, Math.min(100, Math.round((elapsed / TOTAL_MS) * 100)));

      progressEl.style.width = width + '%';
      const container = progressEl.closest('.progress-bar');
      if (container) container.setAttribute('aria-valuenow', String(width));

      const bookedRider = localStorage.getItem('chodek_assigned_rider') || 'Emeka';
      if (width === 0) riderStatusEl.textContent = `${bookedRider} is picking up your order....`;
      if (width >= Math.round(PICKUP_AT * 100) && width < Math.round(EN_ROUTE_AT * 100)) {
        riderStatusEl.textContent = `Order picked up by rider ${bookedRider}.`;
      }
      if (width >= Math.round(EN_ROUTE_AT * 100) && width < 100) {
        riderStatusEl.textContent = `${bookedRider} is on the way.`;
      }
      if (width >= 100) {
        riderStatusEl.textContent = 'Order delivered! Enjoy your meal.';
        clearInterval(interval);
        setTimeout(() => {
          localStorage.removeItem('chodek_order_active');
        }, 5000);
      }
    };

    updateFromElapsed();

    const interval = setInterval(updateFromElapsed, 2000);
  }


  if (!locationEl) return;
  if (!navigator.geolocation || typeof navigator.geolocation.watchPosition !== 'function') {
    locationEl.textContent = 'Live location unavailable on this browser.';
    if (locationHintEl) locationHintEl.textContent = 'Enable location permissions to see your live coordinates.';
    return;
  }

  const fmt = (n) => {
    const num = Number(n);
    if (!Number.isFinite(num)) return String(n);
    return num.toFixed(5);
  };

  let hasSetInitial = false;

  const updateLocation = (pos) => {
    const { latitude, longitude, accuracy } = pos.coords || {};
    const acc = Number(accuracy);
    const accText = Number.isFinite(acc) && acc > 0 ? ` ±${Math.round(acc)}m` : '';

    locationEl.textContent = `${fmt(latitude)}, ${fmt(longitude)}${accText}`;
    if (locationHintEl && !hasSetInitial) {
      locationHintEl.textContent = 'Location updating...';
      hasSetInitial = true;
    }
  };

  const showError = (error) => {
    const msg = error && (error.message || error.code) ? error.message : 'Permission denied.';
    locationEl.textContent = `Location blocked. ${String(msg)}`;
    if (locationHintEl) locationHintEl.textContent = 'You can still track progress without live location.';
  };

  try {
    navigator.geolocation.watchPosition(updateLocation, showError, {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 10000,
    });
  } catch {
    locationEl.textContent = 'Live location failed to start.';
    if (locationHintEl) locationHintEl.textContent = 'Refresh and allow location permissions.';
  }
})();

