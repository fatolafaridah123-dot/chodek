// admin.js – CHODEK Admin Dashboard

document.addEventListener('DOMContentLoaded', () => {
  // Sidebar navigation
  const menuItems = document.querySelectorAll('.sidebar-menu li');
  const sections = document.querySelectorAll('.section');

  const clearActive = () => {
    sections.forEach(s => s.classList.remove('active'));
    menuItems.forEach(i => i.classList.remove('active'));
  };

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.dataset.target;
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;
      clearActive();
      item.classList.add('active');
      targetSection.classList.add('active');
    });
  });

  // Placeholder Add Food button
  const addFoodBtn = document.querySelector('.add-food');
  if (addFoodBtn) {
    addFoodBtn.addEventListener('click', () => {
      alert('Add Food modal would open here.');
    });
  }

  // Edit/Delete button placeholders
  document.body.addEventListener('click', e => {
    if (e.target.closest('.btn-edit')) {
      alert('Edit Food – open edit form.');
    }
    if (e.target.closest('.btn-delete')) {
      if (confirm('Delete this food item?')) {
        alert('Food deleted (demo).');
      }
    }
  });

  // Activate first menu item (Dashboard) on load
  if (menuItems.length) menuItems[0].click();
});
