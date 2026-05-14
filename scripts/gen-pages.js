// gen-pages.js — generates category/<id>.html and products/<slug>.html
// from products.json using minimal HTML shells. Re-run after editing products.json.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/data/products.json"), "utf8"));

const CATEGORY_TEMPLATE = ({ id, title }) => `<!DOCTYPE html>
<html lang="en" data-root="../">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title} — Demo Store</title>
<link rel="stylesheet" href="../assets/css/reset.css" />
<link rel="stylesheet" href="../assets/css/tokens.css" />
<link rel="stylesheet" href="../assets/css/main.css" />
</head>
<body>
<div class="page-shell">
  <div id="site-header"></div>

  <main class="page-main">
    <div class="container">
      <nav class="breadcrumb">
        <a href="../index.html">Home</a>
        <span class="sep">›</span>
        <span class="current" id="cat-crumb">${title}</span>
      </nav>

      <div class="category-layout">
        <aside class="facet-rail">
          <div class="facet-group">
            <h4 data-i18n="category.brand">Brand</h4>
            <ul>
              <li><label><input type="checkbox" disabled /> DemoBrand</label></li>
              <li><label><input type="checkbox" disabled /> StoreLine</label></li>
              <li><label><input type="checkbox" disabled /> Everyday</label></li>
              <li><label><input type="checkbox" disabled /> Apex</label></li>
            </ul>
          </div>
          <div class="facet-group">
            <h4 data-i18n="category.reviews">Customer Reviews</h4>
            <ul>
              <li><a href="#" data-action="unavailable">4 stars &amp; up</a></li>
              <li><a href="#" data-action="unavailable">3 stars &amp; up</a></li>
            </ul>
          </div>
          <div class="facet-group">
            <h4 data-i18n="category.price">Price</h4>
            <ul>
              <li><a href="#" data-action="unavailable">Under $25</a></li>
              <li><a href="#" data-action="unavailable">$25 to $50</a></li>
              <li><a href="#" data-action="unavailable">$50 to $100</a></li>
              <li><a href="#" data-action="unavailable">$100 to $200</a></li>
              <li><a href="#" data-action="unavailable">$200 &amp; above</a></li>
            </ul>
          </div>
          <div class="facet-group">
            <h4 data-i18n="category.deals">Deals &amp; Discounts</h4>
            <ul>
              <li><label><input type="checkbox" disabled /> All discounts</label></li>
              <li><label><input type="checkbox" disabled /> Today's Deals</label></li>
            </ul>
          </div>
        </aside>

        <section class="category-main">
          <div class="category-header">
            <div>
              <h1 id="cat-title">${title}</h1>
              <div id="cat-summary" class="search-summary" style="border-bottom:0;padding-top:4px"></div>
            </div>
            <div class="sort-row">
              <label for="cat-sort" data-i18n="category.sort.label">Sort by:</label>
              <select id="cat-sort">
                <option value="featured" data-i18n="category.sort.featured">Featured</option>
                <option value="price_asc" data-i18n="category.sort.price_asc">Price: Low to High</option>
                <option value="price_desc" data-i18n="category.sort.price_desc">Price: High to Low</option>
                <option value="rating" data-i18n="category.sort.rating">Avg. Customer Review</option>
              </select>
            </div>
          </div>

          <div id="cat-grid"></div>

          <nav class="pagination" aria-label="pagination">
            <span class="current">1</span>
            <a href="#" data-action="unavailable">2</a>
            <a href="#" data-action="unavailable">Next ›</a>
          </nav>
        </section>
      </div>
    </div>
  </main>

  <div id="site-footer"></div>
</div>

<script src="../assets/js/i18n.js"></script>
<script src="../assets/js/cart.js"></script>
<script src="../assets/js/service-unavailable.js"></script>
<script src="../assets/js/components.js"></script>
<script>
  SE.boot(function () { SE.renderCategoryPage("${id}"); });
</script>
</body>
</html>
`;

const PDP_TEMPLATE = ({ slug, title }) => `<!DOCTYPE html>
<html lang="en" data-root="../">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title} — Demo Store</title>
<link rel="stylesheet" href="../assets/css/reset.css" />
<link rel="stylesheet" href="../assets/css/tokens.css" />
<link rel="stylesheet" href="../assets/css/main.css" />
</head>
<body>
<div class="page-shell">
  <div id="site-header"></div>

  <main class="page-main">
    <div class="container">
      <nav class="breadcrumb">
        <a href="../index.html">Home</a>
        <span class="sep">›</span>
        <a id="pdp-crumb-cat-link" href="#"><span id="pdp-crumb-cat"></span></a>
        <span class="sep">›</span>
        <span class="current" id="pdp-crumb-title"></span>
      </nav>

      <section class="pdp-layout">
        <div class="pdp-gallery">
          <div class="main-image" id="pdp-main-image"></div>
          <div class="thumbs" id="pdp-thumbs"></div>
        </div>

        <div class="pdp-info">
          <h1 id="pdp-title"></h1>
          <a class="by-line" href="#" data-action="unavailable">Visit the DemoBrand Store</a>
          <div class="rating-row" id="pdp-rating"></div>
          <div class="price-block" id="pdp-price"></div>

          <h3 data-i18n="pdp.bullets_title">About this item</h3>
          <ul class="bullets" id="pdp-bullets"></ul>
        </div>

        <aside class="buy-box">
          <div class="price-lg" id="pdp-buy-price"></div>
          <div data-i18n="common.free_returns" style="color:var(--text-link);font-size:12px">FREE Returns</div>
          <div class="stock-in" data-i18n="common.in_stock">In Stock</div>
          <div class="qty-row">
            <label for="pdp-qty"><span data-i18n="common.qty">Quantity:</span></label>
            <select id="pdp-qty">
              <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option>
              <option>6</option><option>7</option><option>8</option><option>9</option><option>10</option>
            </select>
          </div>
          <button class="btn btn-cart btn-block" id="pdp-add" data-i18n="common.add_to_cart">Add to Cart</button>
          <a class="btn btn-buy btn-block" href="#" data-action="unavailable" data-i18n="common.buy_now">Buy Now</a>
          <button class="btn btn-secondary btn-block" data-action="unavailable" data-i18n="common.add_to_list">Add to List</button>
        </aside>
      </section>

      <section class="pdp-reviews" id="reviews">
        <h2 data-i18n="pdp.reviews_title">Customer reviews</h2>
        <p style="margin-bottom:14px;font-size:13px;color:var(--text-secondary)">
          <span id="pdp-reviews-count"></span> <span data-i18n="pdp.review_count">global ratings</span>
        </p>
        <div id="pdp-reviews-list"></div>
      </section>
    </div>
  </main>

  <div id="site-footer"></div>
</div>

<script src="../assets/js/i18n.js"></script>
<script src="../assets/js/cart.js"></script>
<script src="../assets/js/service-unavailable.js"></script>
<script src="../assets/js/components.js"></script>
<script>
  SE.boot(function () { SE.renderPdpPage("${slug}"); });
</script>
</body>
</html>
`;

function writeCategoryPages() {
  const dir = path.join(ROOT, "category");
  fs.mkdirSync(dir, { recursive: true });
  for (const cat of DATA.categories) {
    const file = path.join(dir, `${cat.id}.html`);
    fs.writeFileSync(file, CATEGORY_TEMPLATE({ id: cat.id, title: cat.en }));
  }
  console.log(`generated ${DATA.categories.length} category pages`);
}

function writeProductPages() {
  const dir = path.join(ROOT, "products");
  fs.mkdirSync(dir, { recursive: true });
  for (const p of DATA.products) {
    const file = path.join(dir, `${p.slug}.html`);
    fs.writeFileSync(file, PDP_TEMPLATE({ slug: p.slug, title: p.title.en }));
  }
  console.log(`generated ${DATA.products.length} product pages`);
}

writeCategoryPages();
writeProductPages();
