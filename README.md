# static-eshop-demo

A static, Amazon-style storefront for compliance / customs review. Bilingual (English primary, Chinese secondary), 100% static HTML/CSS/JS, no backend. All write-side actions (sign-in, checkout, Buy Now, Sell, etc.) intentionally route to a "Service temporarily unavailable / 系统繁忙，请稍后再试" placeholder page.

## Quick start

The site uses `fetch` for `products.json` and `i18n.json`, so you need a local HTTP server (opening files directly with `file://` won't work for the JSON fetches):

```bash
# Python 3 (no install required on macOS / most Linux)
python3 -m http.server 8000

# Or Node, if you have it
npx http-server -p 8000 -c-1
```

Then open `http://localhost:8000/index.html`.

## Project layout

```
.
├── DESIGN.md                Amazon-inspired design tokens & rationale
├── AGENTS.md                Per-page agent specifications
├── README.md                You are here
├── index.html               Homepage
├── search.html              Search results (reads ?q=)
├── cart.html                Cart (localStorage-backed)
├── login.html               "Service temporarily unavailable" terminal page
├── about.html · contact.html · shipping.html · returns.html
├── privacy.html · terms.html · help.html · sitemap.html
├── category/                One page per category (electronics, fashion, ...)
├── products/                One page per SKU (≈ 64 .html files)
├── scripts/
│   ├── gen-products.js      Generates assets/data/products.json
│   └── gen-pages.js         Generates category/*.html and products/*.html
└── assets/
    ├── css/{reset,tokens,main}.css
    ├── js/{i18n,cart,components,service-unavailable}.js
    ├── data/{products.json,i18n.json}
    └── images/              Drop real product images here (see below)
```

## How it works

- **Shared chrome** (top nav + sub-nav + footer) is injected by `assets/js/components.js` so every page is identical. No copy-pasting markup across files.
- **Bilingual switch** lives in the header (`EN | 中`). Lang is stored in `localStorage.lang`. All static strings use `data-i18n="<key>"` and resolve against `assets/data/i18n.json`.
- **Cart** persists in `localStorage.cart` (`[{ id, qty }]`). Add / quantity-change / delete all work locally. "Proceed to checkout" lands on `login.html`.
- **Service-unavailable interception**: any element with `data-action="unavailable"` (or a `<form data-form="unavailable">`) is hijacked client-side and redirected to `login.html`.
- **Placeholder images**: with no files in `assets/images/`, `components.js` emits an inline SVG for every product slot, colored by SKU hash with the product's initials. This keeps layout stable before you have real photography.

## Replacing data (no code changes needed)

### 1. Replace product images

Drop JPEGs into `assets/images/` using the product slug as the filename — for example, `assets/images/wireless-bluetooth-headphones-pro.jpg`. Then edit `assets/js/components.js` -> `productImage()` to try the real image first:

```js
function productImage(product) {
  const label = localized(product.title);
  // Prefer the local jpg when it exists; fall back to the SVG placeholder.
  return `<img src="${NS.rootUrl("assets/images/" + product.slug + ".jpg")}" alt="${escapeHtml(label)}" onerror="this.replaceWith(Object.assign(document.createElement('span'), { innerHTML: SE.placeholderSvg(product.id, label) }).firstChild);" />`;
}
```

(One-line change. The current default keeps the SVG so the layout is stable on first run.)

### 2. Add / edit / remove products

Edit the `CATEGORIES` array in `scripts/gen-products.js`, then run:

```bash
node scripts/gen-products.js   # rewrites assets/data/products.json
node scripts/gen-pages.js      # regenerates category/*.html and products/*.html
```

### 3. Add a new category

Append a new entry to `CATEGORIES` in `scripts/gen-products.js`, then re-run both scripts above. A new `category/<id>.html` will be produced automatically.

### 4. Change bilingual copy

Open `assets/data/i18n.json` and edit the `en` / `zh` values. The browser picks up the change after a hard refresh.

## What is intentionally non-functional

- Sign in / Create account
- Returns &amp; Orders
- Buy Now / Proceed to checkout / Place order
- Sell on Demo Store / Affiliate / Advertise / Gift Cards / Registry
- Address picker
- Newsletter subscription
- Filter checkboxes on category pages (visual only)
- Pagination "Next" link (visual only — there is only 1 page per category)

All of the above route to `login.html` with the "Service temporarily unavailable / 系统繁忙，请稍后再试" placeholder.

## What does work locally

- Browsing (home, categories, products, search, static pages)
- Site search (`?q=` against product titles in both languages)
- Adding / updating quantity / deleting items in the cart
- Switching language EN | 中 (preserved across reloads)
- Sticky header and footer on every page

## Smoke checklist

1. `python3 -m http.server 8000`
2. Open `http://localhost:8000/` — see Hero + 4 quick-category cards + 12-item recommended grid.
3. Click a product — see PDP with gallery, price, bullets, buy-box, 4 reviews.
4. Click **Add to Cart** — header cart badge increments.
5. Click the cart icon — see your items, change quantity, delete.
6. Click **Proceed to checkout** or **Buy Now** — land on the "Service temporarily unavailable" page.
7. Type a query in the search bar and submit — search.html shows matching items.
8. Click **中** in the header — all chrome and product titles flip to Chinese.
9. Visit `/sitemap.html` — every page on the site is enumerated.

## License

Internal demo. Trademarks and product names referenced here are placeholders only.
