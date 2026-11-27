// admin.js – CHODEK Admin Dashboard
// ------------------------------------------------------------
// Utility: simple wrapper for fetch JSON
function apiRequest(method, url, data = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin"
  };
  if (data) opts.body = JSON.stringify(data);
  return fetch(url, opts).then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  });
}

// ---------- Sidebar navigation ----------
document.querySelectorAll('.sidebar-menu li').forEach(li => {
  li.addEventListener('click', () => {
    const target = li.dataset.target;
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    document.querySelectorAll('.sidebar-menu li').forEach(i => i.classList.remove('active'));
    li.classList.add('active');
  });
});

// ---------- Render helpers ----------
function renderFoodRow(food) {
  const tr = document.createElement('tr');
  tr.dataset.id = food.id;
  tr.innerHTML = `
    <td><img src="${food.image || 'https://via.placeholder.com/40'}" alt="Food" class="food-img"/></td>
    <td>${food.name}</td>
    <td>${food.category}</td>
    <td>$${parseFloat(food.price).toFixed(2)}</td>
    <td>
      <button class="btn btn-sm btn-edit"><i data-lucide="edit-2"></i></button>
      <button class="btn btn-sm btn-delete"><i data-lucide="trash-2"></i></button>
    </td>`;
  return tr;
}

function renderOrderRow(order) {
  const tr = document.createElement('tr');
  tr.dataset.id = order.id;
  const badgeClass = {
    'Pending': 'badge-pending',
    'Preparing': 'badge-preparing',
    'Delivering': 'badge-delivering',
    'Delivered': 'badge-delivered'
  }[order.status] || 'badge-pending';
  tr.innerHTML = `
    <td>#${order.id}</td>
    <td>${order.customer_name}</td>
    <td>${order.food_name || ''}</td>
    <td>$${parseFloat(order.amount).toFixed(2)}</td>
    <td><span class="badge ${badgeClass}">${order.status}</span></td>`;
  return tr;
}

function renderUserRow(user) {
  const tr = document.createElement('tr');
  tr.dataset.id = user.id;
  tr.innerHTML = `
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.phone}</td>
    <td>${user.order_count}</td>`;
  return tr;
}

function renderRiderRow(rider) {
  const tr = document.createElement('tr');
  tr.dataset.id = rider.id;
  const badgeClass = rider.status === 'Active' ? 'badge-active' : 'badge-inactive';
  tr.innerHTML = `
    <td>${rider.name}</td>
    <td>${rider.phone}</td>
    <td><span class="badge ${badgeClass}">${rider.status}</span></td>`;
  return tr;
}

function renderReviewRow(review) {
  const tr = document.createElement('tr');
  tr.dataset.id = review.id;
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  tr.innerHTML = `
    <td>${review.customer_name}</td>
    <td>${review.comment}</td>
    <td><span class="rating">${stars}</span></td>`;
  return tr;
}

function renderDealRow(deal) {
  const tr = document.createElement('tr');
  tr.dataset.id = deal.id;
  tr.innerHTML = `
    <td>${deal.name}</td>
    <td>${deal.discount}%</td>
    <td>${deal.expiry_date}</td>`;
  return tr;
}

// ---------- Load data ----------
function loadFoods() {
  const tbody = document.getElementById('food-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/foods/getFoods.php')
    .then(data => {
      data.forEach(food => tbody.appendChild(renderFoodRow(food)));
      lucide.createIcons(); // refresh icons in new rows
    })
    .catch(err => console.error('Food load error', err));
}

function loadOrders() {
  const tbody = document.getElementById('orders-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/orders/getOrders.php')
    .then(data => {
      data.forEach(order => tbody.appendChild(renderOrderRow(order)));
    })
    .catch(err => console.error('Order load error', err));
}

function loadUsers() {
  const tbody = document.getElementById('users-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/users/getUsers.php')
    .then(data => {
      data.forEach(user => tbody.appendChild(renderUserRow(user)));
    })
    .catch(err => console.error('User load error', err));
}

function loadRiders() {
  const tbody = document.getElementById('riders-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/riders/getRiders.php')
    .then(data => {
      data.forEach(r => tbody.appendChild(renderRiderRow(r)));
    })
    .catch(err => console.error('Rider load error', err));
}

function loadReviews() {
  const tbody = document.getElementById('reviews-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/reviews/getReviews.php')
    .then(data => {
      data.forEach(rv => tbody.appendChild(renderReviewRow(rv)));
    })
    .catch(err => console.error('Review load error', err));
}

function loadDeals() {
  const tbody = document.getElementById('deals-tbody');
  tbody.innerHTML = '';
  apiRequest('GET', 'api/deals/getDeals.php')
    .then(data => {
      data.forEach(d => tbody.appendChild(renderDealRow(d)));
    })
    .catch(err => console.error('Deal load error', err));
}

// ---------- Add Food (simple prompt version) ----------
function addFoodPrompt() {
  const name = prompt('Food name:');
  if (!name) return;
  const category = prompt('Category:');
  const price = prompt('Price (e.g., 12.99):');
  const image = prompt('Image URL (optional):');
  apiRequest('POST', 'api/foods/addFood.php', { name, category, price, image })
    .then(() => loadFoods())
    .catch(err => alert('Add failed: ' + err));
}

document.querySelector('.add-food').addEventListener('click', addFoodPrompt);

// ---------- Edit / Delete delegation ----------
function delegateFoodActions(e) {
  const btn = e.target.closest('button');
  if (!btn) return;
  const tr = btn.closest('tr');
  const id = tr.dataset.id;
  if (btn.classList.contains('btn-edit')) {
    const currentName = tr.children[1].textContent;
    const newName = prompt('New name:', currentName);
    if (!newName) return;
    const newCategory = prompt('New category:', tr.children[2].textContent);
    const newPrice = prompt('New price:', tr.children[3].textContent.replace('$', ''));
    const newImage = prompt('New image URL (optional):', tr.children[0].querySelector('img').src);
    apiRequest('POST', 'api/foods/editFood.php', { id, name: newName, category: newCategory, price: newPrice, image: newImage })
      .then(() => loadFoods())
      .catch(err => alert('Edit failed: ' + err));
  } else if (btn.classList.contains('btn-delete')) {
    if (!confirm('Delete this food?')) return;
    apiRequest('POST', 'api/foods/deleteFood.php', { id })
      .then(() => loadFoods())
      .catch(err => alert('Delete failed: ' + err));
  }
}

document.getElementById('food-tbody').addEventListener('click', delegateFoodActions);

// ---------- Initial load ----------
window.addEventListener('DOMContentLoaded', () => {
  // activate first sidebar item
  const firstLi = document.querySelector('.sidebar-menu li');
  firstLi && firstLi.click();
  loadFoods();
  loadOrders();
  loadUsers();
  loadRiders();
  loadReviews();
  loadDeals();
});
// ------------------------------------------------------------
