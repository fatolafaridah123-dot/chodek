# Chodek UI/UX Enhancements - Implementation Checklist

## 1) Category filters + menu slider
- [x] Add `category` field to each item in `js/app.js`.
- [x] Update `menu.html` to include category filter buttons UI.
- [x] Update `js/app.js` rendering to filter by category (and search text).
- [x] Add a horizontally scrollable food slider section to `menu.html`.

## 2) Dark mode across all pages
- [ ] Add dark mode toggle button to nav markup in `index.html`, `menu.html`, `cart.html`, `checkout.html`.
- [ ] Add theme variables + `[data-theme="dark"]` overrides in `css/style.css`.
- [x] Add JS in `js/app.js` to apply/persist theme.

## 3) Loading screen overlay + mobile navbar animation
- [ ] Add loading overlay markup to all 4 pages.
- [ ] Add CSS for loading overlay + animations in `css/style.css`.
- [ ] Add mobile hamburger UI + slide-down animation in `css/style.css`.
- [ ] Add JS to control mobile menu open/close and hide loader.

## 4) Checkout animations
- [ ] Add checkout form animations and loading state on submit.
- [ ] Update `checkout.html` submit button behavior.
- [ ] Ensure order total updates remain unaffected.

## 5) Validation
- [ ] Open pages (index/menu/cart/checkout) and verify no JS crashes.
- [ ] Test category filter + search combination.
- [ ] Test dark mode persistence after refresh.
- [ ] Test loading overlay disappears on load.
- [ ] Test checkout submit animation.

