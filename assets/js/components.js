// components.js — shared rendering helpers for the static demo eshop.
// Provides: data loading, header/footer injection, product cards, stars,
// placeholder SVG images, and per-page render entry points used by HTML files.

(function () {
  const NS = (window.SE = window.SE || {});

  /* ------------------------- Data loading ------------------------- */

  const dataState = { ready: null, products: [], categories: [], byId: {}, bySlug: {} };

  function loadData() {
    if (dataState.ready) return dataState.ready;
    dataState.ready = fetch(NS.rootUrl("assets/data/products.json"))
      .then((r) => r.json())
      .then((d) => {
        dataState.products = d.products || [];
        dataState.categories = d.categories || [];
        dataState.byId = Object.fromEntries(dataState.products.map((p) => [p.id, p]));
        dataState.bySlug = Object.fromEntries(dataState.products.map((p) => [p.slug, p]));
      })
      .catch((err) => console.warn("products: failed to load", err));
    return dataState.ready;
  }
  NS.loadData = loadData;
  NS.data = dataState;

  /* ------------------------- Misc helpers ------------------------- */

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  NS.escapeHtml = escapeHtml;

  function localized(field) {
    const lang = (NS.i18n && NS.i18n.lang) || "en";
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || "";
  }
  NS.localized = localized;

  function formatPrice(p) {
    if (typeof p !== "number") return "";
    const [intPart, decPart = "00"] = p.toFixed(2).split(".");
    return `<span class="currency">$</span><span class="int">${intPart}</span><span class="dec">.${decPart}</span>`;
  }
  NS.formatPrice = formatPrice;

  function totalReviews(products) {
    return products.reduce((s, p) => s + (p.reviews || 0), 0);
  }
  NS.totalReviews = totalReviews;

  /* ------------------------- Placeholder image ------------------------- */

  const PLACEHOLDER_COLORS = [
    ["#FFE2A8", "#0F1111"],
    ["#D6E4FF", "#0F1111"],
    ["#D1F0D8", "#0F1111"],
    ["#FFD4D1", "#0F1111"],
    ["#E8D5FF", "#0F1111"],
    ["#FFF2BD", "#0F1111"],
    ["#C9F0F0", "#0F1111"],
    ["#FFD6A8", "#0F1111"],
  ];

  function hashSeed(seed) {
    let h = 0;
    for (let i = 0; i < seed.length; i++) {
      h = (h * 31 + seed.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
  }

  function placeholderSvg(seed, label) {
    const idx = hashSeed(seed) % PLACEHOLDER_COLORS.length;
    const [bg, fg] = PLACEHOLDER_COLORS[idx];
    const initials = (label || seed || "?").trim().slice(0, 2).toUpperCase();
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${escapeHtml(label || seed)}">
      <rect width="200" height="200" fill="${bg}"/>
      <text x="100" y="115" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="86" font-weight="700" fill="${fg}">${escapeHtml(initials)}</text>
    </svg>`;
  }
  NS.placeholderSvg = placeholderSvg;

  function productImage(product, opts = {}) {
    const label = localized(product.title);
    const svg = placeholderSvg(product.id || product.slug || label, label);
    // For now we always render the SVG placeholder so the layout is stable
    // even before real images exist under assets/images/.
    // Replacing assets/images/<slug>.jpg later requires editing this function
    // (or the per-page templates) to prefer the file when present.
    return svg;
  }
  NS.productImage = productImage;

  /* ------------------------- Stars ------------------------- */

  function starsHtml(rating) {
    const r = Math.max(0, Math.min(5, Number(rating) || 0));
    let html = '<span class="stars" aria-label="' + r.toFixed(1) + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      let fill = 0;
      if (r >= i) fill = 1;
      else if (r > i - 1) fill = r - (i - 1);
      html += starSvg(fill);
    }
    html += "</span>";
    return html;
  }
  NS.starsHtml = starsHtml;

  function starSvg(fillRatio) {
    const id = "star-" + Math.random().toString(36).slice(2, 8);
    const stopPercent = (fillRatio * 100).toFixed(0) + "%";
    return `<svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="${id}">
          <stop offset="${stopPercent}" stop-color="#FFA41C"/>
          <stop offset="${stopPercent}" stop-color="#E7E7E7"/>
        </linearGradient>
      </defs>
      <path fill="url(#${id})" d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.51L12 17.4l-5.84 3.08 1.11-6.51L2.55 9.37l6.53-.95L12 2.5z"/>
    </svg>`;
  }

  /* ------------------------- Header / Footer ------------------------- */

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const cartCount = NS.cart ? NS.cart.count() : 0;
    mount.innerHTML = `
<header class="site-header">
  <div class="nav-top">
    <div class="nav-top-inner">
      <a class="nav-cell" href="${NS.rootUrl("index.html")}" aria-label="Demo Store home">
        <span class="nav-logo"><span class="logo-mark">demo</span>.store</span>
      </a>
      <a class="nav-cell" href="#" data-action="unavailable">
        <span>
          <div class="label-small" data-i18n="nav.deliver_to">Deliver to</div>
          <div class="label-large" data-i18n="nav.deliver_addr">United States</div>
        </span>
      </a>
      <form class="nav-search" role="search" action="${NS.rootUrl("search.html")}" method="get">
        <label class="sr-only" for="search-input">Search</label>
        <select aria-label="Search in" name="cat" id="search-cat" data-i18n-attr="aria-label:nav.search_all">
          <option value="all" data-i18n="nav.search_all">All</option>
        </select>
        <input id="search-input" type="text" name="q" data-i18n-attr="placeholder:nav.search_placeholder,aria-label:nav.search_placeholder" placeholder="Search Demo Store" autocomplete="off"/>
        <button type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        </button>
      </form>
      <div class="nav-cell nav-lang" aria-label="Language switcher">
        <button type="button" data-lang="en">EN</button>
        <span>|</span>
        <button type="button" data-lang="zh">中</button>
      </div>
      <a class="nav-cell" href="#" data-action="unavailable">
        <span>
          <div class="label-small" data-i18n="nav.hello_user">Hello, sign in</div>
          <div class="label-large" data-i18n="nav.account_lists">Account &amp; Lists</div>
        </span>
      </a>
      <a class="nav-cell" href="#" data-action="unavailable">
        <span>
          <div class="label-small" data-i18n="nav.returns">Returns</div>
          <div class="label-large" data-i18n="nav.orders">&amp; Orders</div>
        </span>
      </a>
      <a class="nav-cell nav-cart" href="${NS.rootUrl("cart.html")}">
        <span class="nav-cart-count" id="cart-count">${cartCount}</span>
        <svg class="nav-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M6 6L4 2H1"/></svg>
        <span class="label-large" data-i18n="nav.cart">Cart</span>
      </a>
    </div>
  </div>
  <div class="nav-sub">
    <div class="nav-sub-inner">
      <a class="all-menu" href="#" data-action="unavailable">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        <span data-i18n="nav.sub.all">All</span>
      </a>
      <a href="#" data-action="unavailable" data-i18n="nav.sub.deals">Today's Deals</a>
      <a href="${NS.rootUrl("help.html")}" data-i18n="nav.sub.cs">Customer Service</a>
      <a href="#" data-action="unavailable" data-i18n="nav.sub.registry">Registry</a>
      <a href="#" data-action="unavailable" data-i18n="nav.sub.giftcards">Gift Cards</a>
      <a href="#" data-action="unavailable" data-i18n="nav.sub.sell">Sell</a>
    </div>
  </div>
</header>`;

    mount.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => NS.i18n.setLang(btn.dataset.lang));
    });
    updateLangButtons();
    if (NS.i18n) NS.i18n.applyAll(mount);
  }
  NS.renderHeader = renderHeader;

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    mount.innerHTML = `
<footer class="site-footer">
  <div class="footer-backtotop" id="footer-backtotop" data-i18n="footer.backtotop">Back to top</div>
  <div class="footer-main">
    <div class="container">
      <div class="footer-cols">
        <div>
          <h4 data-i18n="footer.col1.title">Get to Know Us</h4>
          <ul>
            <li><a href="${NS.rootUrl("about.html")}" data-i18n="footer.col1.about">About Us</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col1.careers">Careers</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col1.press">Press Releases</a></li>
            <li><a href="${NS.rootUrl("sitemap.html")}" data-i18n="footer.col1.sitemap">Site Map</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer.col2.title">Make Money with Us</h4>
          <ul>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col2.sell">Sell on Demo Store</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col2.affiliate">Become an Affiliate</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col2.advertise">Advertise Your Products</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer.col3.title">Payment Products</h4>
          <ul>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col3.cards">Store Card</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col3.business">Business Card</a></li>
            <li><a href="#" data-action="unavailable" data-i18n="footer.col3.shop">Shop with Points</a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer.col4.title">Let Us Help You</h4>
          <ul>
            <li><a href="${NS.rootUrl("help.html")}" data-i18n="footer.col4.help">Help Center</a></li>
            <li><a href="${NS.rootUrl("shipping.html")}" data-i18n="footer.col4.shipping">Shipping Rates &amp; Policies</a></li>
            <li><a href="${NS.rootUrl("returns.html")}" data-i18n="footer.col4.returns">Returns &amp; Replacements</a></li>
            <li><a href="${NS.rootUrl("privacy.html")}" data-i18n="footer.col4.privacy">Privacy Notice</a></li>
            <li><a href="${NS.rootUrl("terms.html")}" data-i18n="footer.col4.terms">Conditions of Use</a></li>
            <li><a href="${NS.rootUrl("contact.html")}" data-i18n="footer.col4.contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-mid">
    <a class="nav-logo" href="${NS.rootUrl("index.html")}"><span class="logo-mark">demo</span>.store</a>
  </div>
  <div class="footer-bottom">
    <ul>
      <li><a href="${NS.rootUrl("terms.html")}" data-i18n="footer.col4.terms">Conditions of Use</a></li>
      <li><a href="${NS.rootUrl("privacy.html")}" data-i18n="footer.col4.privacy">Privacy Notice</a></li>
      <li><a href="${NS.rootUrl("sitemap.html")}" data-i18n="footer.col1.sitemap">Site Map</a></li>
    </ul>
    <div data-i18n="footer.bottom.copy">© 1996-2026, Demo Store, Inc. or its affiliates</div>
  </div>
</footer>`;
    const back = document.getElementById("footer-backtotop");
    if (back) back.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    if (NS.i18n) NS.i18n.applyAll(mount);
  }
  NS.renderFooter = renderFooter;

  function updateLangButtons() {
    document.querySelectorAll("[data-lang]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === (NS.i18n && NS.i18n.lang));
    });
  }

  function updateCartBadge() {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = NS.cart ? NS.cart.count() : 0;
  }

  /* ------------------------- Card / Row markup ------------------------- */

  function productCard(p) {
    const url = NS.rootUrl(`products/${p.slug}.html`);
    return `
<a class="product-card" href="${url}">
  <div class="img-wrap">${productImage(p)}</div>
  <div class="title">${escapeHtml(localized(p.title))}</div>
  <div class="rating-row">
    ${starsHtml(p.rating)}
    <span class="rating-count">${p.reviews.toLocaleString()}</span>
  </div>
  <div class="price">${formatPrice(p.price)}</div>
  <div class="prime"><span class="prime-mark">prime</span><span data-i18n="common.prime">FREE delivery</span></div>
</a>`;
  }
  NS.productCard = productCard;

  function productGrid(products) {
    return `<div class="product-grid">${products.map(productCard).join("")}</div>`;
  }
  NS.productGrid = productGrid;

  function productRowSearch(p) {
    const url = NS.rootUrl(`products/${p.slug}.html`);
    const bullets = (p.bullets && (p.bullets[NS.i18n.lang] || p.bullets.en)) || [];
    return `
<a class="search-row" href="${url}">
  <div class="img-wrap">${productImage(p)}</div>
  <div>
    <h3>${escapeHtml(localized(p.title))}</h3>
    <div class="rating-row">${starsHtml(p.rating)} <span class="rating-count">${p.reviews.toLocaleString()}</span></div>
    <div class="price">${formatPrice(p.price)}</div>
    <div class="desc">${escapeHtml(bullets.slice(0, 2).join(" "))}</div>
  </div>
</a>`;
  }
  NS.productRowSearch = productRowSearch;

  /* ------------------------- Page renderers ------------------------- */

  function getCategory(catId) {
    return dataState.categories.find((c) => c.id === catId);
  }
  NS.getCategory = getCategory;

  function productsByCategory(catId) {
    return dataState.products.filter((p) => p.category === catId);
  }
  NS.productsByCategory = productsByCategory;

  function renderHome() {
    const recoMount = document.getElementById("home-reco");
    const alsoMount = document.getElementById("home-also");
    const quickMount = document.getElementById("home-quick");
    if (recoMount) recoMount.innerHTML = productGrid(dataState.products.slice(0, 12));
    if (alsoMount) alsoMount.innerHTML = productGrid(dataState.products.slice(12, 24));
    if (quickMount) {
      const cats = ["electronics", "home-kitchen", "fashion", "books"];
      const titleKeyMap = {
        electronics: "home.cat.electronics",
        "home-kitchen": "home.cat.home",
        fashion: "home.cat.fashion",
        books: "home.cat.books",
      };
      quickMount.innerHTML = cats
        .map((c) => {
          const items = productsByCategory(c).slice(0, 4);
          const grid = items.map((p) => `<div>${productImage(p)}</div>`).join("");
          return `
<div class="cat-quick-card">
  <h3 data-i18n="${titleKeyMap[c]}">${escapeHtml(localized(getCategory(c)))}</h3>
  <div class="img-mini-grid">${grid}</div>
  <a class="see-more" href="${NS.rootUrl(`category/${c}.html`)}" data-i18n="home.cat.see_more">See more</a>
</div>`;
        })
        .join("");
    }
    if (NS.i18n) NS.i18n.applyAll(document);
  }
  NS.renderHome = renderHome;

  function renderCategoryPage(catId) {
    const cat = getCategory(catId);
    const products = productsByCategory(catId);
    const titleEl = document.getElementById("cat-title");
    const crumbEl = document.getElementById("cat-crumb");
    const gridMount = document.getElementById("cat-grid");
    const sumEl = document.getElementById("cat-summary");
    if (titleEl && cat) titleEl.textContent = localized(cat);
    if (crumbEl && cat) crumbEl.textContent = localized(cat);
    if (gridMount) gridMount.innerHTML = productGrid(products);
    if (sumEl) sumEl.textContent = `1-${products.length} of ${products.length} results`;
    bindSortControl(catId);
  }
  NS.renderCategoryPage = renderCategoryPage;

  function bindSortControl(catId) {
    const sel = document.getElementById("cat-sort");
    const mount = document.getElementById("cat-grid");
    if (!sel || !mount) return;
    sel.onchange = () => {
      const all = productsByCategory(catId).slice();
      switch (sel.value) {
        case "price_asc":
          all.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          all.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          all.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
      mount.innerHTML = productGrid(all);
    };
  }

  function renderSearchPage() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("q") || "").trim();
    const summary = document.getElementById("search-summary");
    const list = document.getElementById("search-list");
    const input = document.querySelector(".nav-search input[name='q']");
    if (input && q) input.value = q;
    const matches = q
      ? dataState.products.filter((p) =>
          ((p.title.en || "") + " " + (p.title.zh || "")).toLowerCase().includes(q.toLowerCase())
        )
      : dataState.products.slice(0, 20);
    if (summary) {
      if (q) {
        const resultsWord = (NS.i18n && NS.i18n.t("common.results_for")) || "results for";
        summary.innerHTML = `1-${matches.length} of ${matches.length} ${resultsWord} <strong>"${escapeHtml(q)}"</strong>`;
      } else {
        summary.textContent = `${matches.length} items`;
      }
    }
    if (list) {
      if (matches.length === 0) {
        const noKey = (NS.i18n && NS.i18n.t("common.no_results")) || "No results.";
        list.innerHTML = `<p style="padding:24px;background:#fff;border-radius:4px">${escapeHtml(noKey)}</p>` + productGrid(dataState.products.slice(0, 8));
      } else {
        list.innerHTML = matches.map(productRowSearch).join("");
      }
    }
  }
  NS.renderSearchPage = renderSearchPage;

  function renderPdpPage(slug) {
    const p = dataState.bySlug[slug];
    if (!p) return;
    const cat = getCategory(p.category);
    const crumbCat = document.getElementById("pdp-crumb-cat");
    const crumbCatLink = document.getElementById("pdp-crumb-cat-link");
    const crumbTitle = document.getElementById("pdp-crumb-title");
    const title = document.getElementById("pdp-title");
    const ratingRow = document.getElementById("pdp-rating");
    const priceEl = document.getElementById("pdp-price");
    const bullets = document.getElementById("pdp-bullets");
    const mainImg = document.getElementById("pdp-main-image");
    const thumbs = document.getElementById("pdp-thumbs");
    const buyPrice = document.getElementById("pdp-buy-price");
    const reviewsCount = document.getElementById("pdp-reviews-count");
    const reviewsList = document.getElementById("pdp-reviews-list");
    if (crumbCat) crumbCat.textContent = localized(cat);
    if (crumbCatLink) crumbCatLink.href = NS.rootUrl(`category/${p.category}.html`);
    if (crumbTitle) crumbTitle.textContent = localized(p.title);
    if (title) title.textContent = localized(p.title);
    if (ratingRow) ratingRow.innerHTML = `${starsHtml(p.rating)} <a href="#reviews" class="rating-count">${p.reviews.toLocaleString()}</a>`;
    if (priceEl) priceEl.innerHTML = formatPrice(p.price);
    if (buyPrice) buyPrice.innerHTML = formatPrice(p.price);
    if (bullets) {
      const bs = (p.bullets && (p.bullets[NS.i18n.lang] || p.bullets.en)) || [];
      bullets.innerHTML = bs.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
    }
    if (mainImg) mainImg.innerHTML = productImage(p);
    if (thumbs) thumbs.innerHTML = [1, 2, 3, 4].map(() => `<div>${productImage(p)}</div>`).join("");
    if (reviewsCount) reviewsCount.textContent = p.reviews.toLocaleString();
    if (reviewsList) {
      reviewsList.innerHTML = (p.review_items || []).map((r) => `
<div class="review-item">
  <div class="reviewer">${escapeHtml(NS.i18n.lang === "zh" ? r.author_zh : r.author_en)}</div>
  ${starsHtml(r.rating)}
  <div class="title">${escapeHtml(NS.i18n.lang === "zh" ? r.title_zh : r.title_en)}</div>
  <div class="meta">${escapeHtml(r.date)}</div>
  <div class="body">${escapeHtml(NS.i18n.lang === "zh" ? r.body_zh : r.body_en)}</div>
</div>`).join("");
    }
    // Use onclick (not addEventListener) so repeated renders (e.g. on
    // language switch) cannot stack duplicate handlers on the same button.
    const addBtn = document.getElementById("pdp-add");
    if (addBtn) {
      addBtn.onclick = () => {
        const qty = Number((document.getElementById("pdp-qty") || { value: 1 }).value) || 1;
        NS.cart.add(p.id, qty);
        addBtn.textContent = NS.i18n.lang === "zh" ? "已加入购物车" : "Added to Cart";
        setTimeout(() => {
          addBtn.textContent = NS.i18n.t("common.add_to_cart");
        }, 1400);
      };
    }
  }
  NS.renderPdpPage = renderPdpPage;

  function renderCartPage() {
    const items = NS.cart.list();
    const products = items.map((it) => ({ ...dataState.byId[it.id], qty: it.qty })).filter((p) => p && p.id);
    const empty = document.getElementById("cart-empty");
    const layout = document.getElementById("cart-layout");
    const list = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("cart-subtotal");
    const countEl = document.getElementById("cart-item-count");
    if (products.length === 0) {
      if (empty) empty.hidden = false;
      if (layout) layout.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    if (layout) layout.hidden = false;
    const subtotal = products.reduce((s, p) => s + p.price * p.qty, 0);
    if (subtotalEl) subtotalEl.innerHTML = formatPrice(subtotal);
    if (countEl) countEl.textContent = products.reduce((s, p) => s + p.qty, 0);
    if (list) {
      list.innerHTML = products.map((p) => `
<div class="cart-item" data-id="${p.id}">
  <a class="img-wrap" href="${NS.rootUrl(`products/${p.slug}.html`)}">${productImage(p)}</a>
  <div class="info">
    <h3><a href="${NS.rootUrl(`products/${p.slug}.html`)}">${escapeHtml(localized(p.title))}</a></h3>
    <div class="stock" data-i18n="common.in_stock">In Stock</div>
    <div class="controls">
      <label><span data-i18n="common.qty">Quantity:</span>
        <select data-qty>
          ${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${p.qty === i + 1 ? " selected" : ""}>${i + 1}</option>`).join("")}
        </select>
      </label>
      <span class="sep">|</span>
      <span class="link" data-remove data-i18n="common.delete">Delete</span>
      <span class="sep">|</span>
      <span class="link" data-action="unavailable" data-i18n="common.save_for_later">Save for later</span>
    </div>
  </div>
  <div class="price-col">$${(p.price * p.qty).toFixed(2)}</div>
</div>`).join("");
      list.querySelectorAll(".cart-item").forEach((el) => {
        const id = el.dataset.id;
        const qtySel = el.querySelector("[data-qty]");
        if (qtySel) qtySel.addEventListener("change", () => NS.cart.setQty(id, Number(qtySel.value)));
        const del = el.querySelector("[data-remove]");
        if (del) del.addEventListener("click", () => NS.cart.remove(id));
      });
    }
    if (NS.i18n) NS.i18n.applyAll(document);
  }
  NS.renderCartPage = renderCartPage;

  /* ------------------------- Boot ------------------------- */

  function boot(pageInit) {
    const i18nReady = NS.i18n.init();
    const dataReady = loadData();
    Promise.all([i18nReady, dataReady]).then(() => {
      renderHeader();
      renderFooter();
      updateCartBadge();
      if (typeof pageInit === "function") pageInit();
      if (NS.i18n) NS.i18n.applyAll(document);
    });
    window.addEventListener("langchange", () => {
      renderHeader();
      renderFooter();
      updateCartBadge();
      if (NS.i18n) NS.i18n.applyAll(document);
      if (typeof pageInit === "function") pageInit();
    });
    window.addEventListener("cartchange", () => {
      updateCartBadge();
    });
  }
  NS.boot = boot;
})();
