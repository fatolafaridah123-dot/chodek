# CHODEK UI/UX Redesign + Lucide Icons (Progress)

## Step 0 — Preparation
- [x] Inspect existing HTML/CSS/JS structure (index/menu/cart/checkout/login/signup, css/vars.css, css/style.css, js/app.js)
- [x] Identify where emojis are used (HTML + JS-injected strings + rider map labels + checkout overlay + reviews meta)



## Step 1 — Lucide Icons Infrastructure
- [x] Add Lucide script include to all relevant HTML pages
- [x] Use Poppins font across the app


- [x] Add a shared icon CSS class (hover animation + theme color)
- [ ] Replace emoji-based icon placeholders in UI with Lucide `<i data-lucide="...">`
- [ ] Ensure `lucide.createIcons()` runs safely on each page

## Step 2 — Emoji Removal (ABSOLUTE)
- [ ] Remove ALL emoji characters used as icons in HTML pages
- [ ] Remove ALL emoji characters embedded in JS strings (reviews modal, delivery badges, popups, checkout overlay, rider map labels)
- [ ] Verify no remaining emojis in rendered content

## Step 3 — Premium Homepage Redesign (CHODEK)
- [ ] Redesign hero section (welcome card w/ orange border + glow + floating animation)
- [ ] Add premium search bar with Lucide search icon + focus animation
- [ ] Add glassmorphism navbar polish (sticky + hover underline + active indicator)
- [ ] Add homepage sections:
  - [ ] Popular Foods
  - [ ] Trending Foods
  - [ ] Categories
  - [ ] Top Riders
  - [ ] Reviews
  - [ ] Exclusive Deals
  - [ ] Statistics Counter
  - [ ] Why Choose Chodek
- [ ] Add fade-in on scroll + slide-up animations
- [ ] Add ripple click effect + hover lift for buttons/cards

## Step 4 — Color System / Typography
- [ ] Use Poppins font across the app
- [ ] Apply exact page palettes from your spec via body classes

## Step 5 — Cart / Checkout / Auth / Tracking Visual Refresh
- [ ] Update cart and checkout UI styling (shadows/buttons/cards)
- [ ] Update login/signup UI to match premium system
- [ ] Update rider tracking card/map look without breaking logic

## Step 6 — Verification
- [ ] Manual checks:
  - [ ] Menu search + category filter still works
  - [ ] Add/remove/quantity cart works
  - [ ] Checkout totals + promo codes work
  - [ ] Reviews modal opens/closes
  - [ ] Rider tracking progress + live location still runs
- [ ] Confirm Lucide icons exist for all required categories

