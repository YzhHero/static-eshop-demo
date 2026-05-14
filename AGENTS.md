# Agents 配置说明

> 站点定位：参考亚马逊的静态展示站（用于合规检查展示），英文为主、中文为辅。所有"写操作"（注册/登录/下单/结算/Buy Now/Sell 等）统一跳 `login.html` 显示 `Service temporarily unavailable / 系统繁忙，请稍后再试`。商品图与商品数据由 `assets/data/products.json` 与 `assets/images/` 驱动，**先用 SVG 占位图跑通，后续替换即可**。

## 0. 全局约定（所有页面共享）

- 设计基线：[DESIGN.md](DESIGN.md)（Amazon 风格 · 浅色 + 橙黄）
- 字体：`"Amazon Ember", Arial, sans-serif`（Ember 版权字体省略，自动 fallback）
- 公共样式：`assets/css/reset.css` + `assets/css/tokens.css` + `assets/css/main.css`
- 公共脚本：`assets/js/i18n.js` + `assets/js/components.js` + `assets/js/cart.js` + `assets/js/service-unavailable.js`
- 公共数据：`assets/data/products.json`、`assets/data/i18n.json`
- 双语机制：所有静态文案使用 `data-i18n="key"`；`localStorage.lang ∈ {en, zh}`，默认 `en`，右上角 `EN | 中` 切换
- "服务不可用"机制：所有写操作元素加 `data-action="unavailable"`，`service-unavailable.js` 统一拦截 → 跳 `login.html`
- 购物车：`localStorage.cart` 数组，结构 `[{ id, slug, qty }]`；`cart.js` 提供 add / remove / setQty / count / subtotal
- 商品图占位：`components.js` 在 `<img data-sku-image="sku-xxx">` 找不到真实图时即时生成 SVG 占位图（品牌色背景 + 商品首字母）

## 1. HeaderAgent（公共 Agent）

- 目标：生成所有页面顶部统一的双层 Header
- 输出位置：`components.js` 中 `renderHeader()`，在页面 `<div id="site-header"></div>` 处注入
- 固定行为：
  - **顶部条**（`#131921`）：Logo（链 `index.html`） / Deliver-to 地址占位 / 全分类下拉 + 搜索输入 + 黄色搜索按钮（提交跳 `search.html?q=...`） / 语言切换 `EN | 中` / Hello, sign in（→ login.html）/ Returns & Orders（→ login.html）/ Cart（显示 `localStorage.cart` 数量，→ cart.html）
  - **次级条**（`#232F3E`）：All（汉堡菜单图标） / Today's Deals / Customer Service（→ help.html） / Registry（→ login.html）/ Gift Cards（→ login.html）/ Sell（→ login.html）
- 可扩展：地址区域文案、汉堡菜单内的分类清单（从 `products.json` 自动聚合）

## 2. FooterAgent（公共 Agent）

- 目标：生成所有页面底部统一的四段式 Footer
- 输出位置：`components.js` 中 `renderFooter()`，在 `<div id="site-footer"></div>` 处注入
- 固定行为：
  - **Back to top** 条（`#37475A`，点击回到页面顶部）
  - **四列链接区**（`#232F3E`）：Get to Know Us / Make Money with Us / Payment Products / Let Us Help You（每列 4–6 条链接，分别指向 about、contact、shipping、returns、privacy、terms、help、sitemap）
  - **Logo + 语言/地区** 条（`#131A22`）：小 Logo + 语言切换镜像 + 地区"United States"占位
  - **版权条**（`#131A22`）：`© 1996-2026, Demo Store, Inc. or its affiliates` + Conditions of Use / Privacy Notice / Your Ads Privacy Choices 链接
- 可扩展：公司名（默认 `Demo Store`）、版权年份、底部小链接清单

## 3. I18nAgent（公共 Agent）

- 目标：维护双语字典并驱动页面文案切换
- 输出文件：`assets/data/i18n.json`、`assets/js/i18n.js`
- 固定行为：
  - 字典结构 `{ "<key>": { "en": "...", "zh": "..." } }`
  - 扫描 `[data-i18n]` 替换 `textContent`，`[data-i18n-attr="placeholder:key"]` 替换 `placeholder`/`title`/`aria-label`
  - 切换语言写 `localStorage.lang`，并触发 `window.dispatchEvent(new Event('langchange'))`，所有组件订阅
  - 商品标题与 bullets 走 `products.json` 自身的 `{ en, zh }`，不进字典
- 可扩展：新增 key、新增第三语言

## 4. ServiceUnavailableAgent（公共 Agent）

- 目标：把所有"需要后端"的操作统一导到占位页
- 输出文件：`assets/js/service-unavailable.js`、`login.html`
- 固定行为：
  - 监听全局 click，匹配 `[data-action="unavailable"]` 或 `[data-href="login"]` 时 `preventDefault()` 后跳 `login.html`
  - 监听全局 submit，匹配 `<form data-form="unavailable">` 时同样跳 `login.html`
  - `login.html`：满屏卡片，居中显示 `Service temporarily unavailable. Please try again later. / 系统繁忙，请稍后再试`，并附 `Back to home` 链接
- 涉及交互清单：Sign in、Create account、Returns & Orders、Sell、Gift Cards、Registry、Buy Now、Proceed to checkout、Place order、Subscribe to newsletter

## 5. HomePageAgent

- 目标：生成商城首页
- 输出文件：`index.html`
- 固定行为：
  - 注入公共 Header / Footer
  - Hero 大轮播位（先用 CSS 渐变 + 文案占位，2 张轮播图）
  - 4 张分类入口卡（Top categories：Electronics、Home & Kitchen、Fashion、Books）
  - "Recommended for you" 商品网格（从 `products.json` 取前 12 个）
  - "Customers also bought" 横向滚动条（取另外 8 个）
- 可扩展：Hero 文案/图片、入口分类、推荐策略

## 6. CategoryPageAgent

- 目标：生成分类页
- 输出文件示例：`category/electronics.html`、`category/home-kitchen.html` 等共 8 个
- 固定行为：
  - 注入公共 Header / Footer
  - 面包屑：`Home › <Category>`
  - 左侧筛选 facet 占位：Brand / Customer Reviews（星级）/ Price（区间复选）/ Deals（纯视觉无状态）
  - 右侧商品网格：从 `products.json` 按 `category` 过滤渲染
  - 顶部 Sort 下拉：Featured / Price Low to High / Price High to Low / Avg. Customer Review（仅前端排序）
  - 分页：每页 10 件，最多 1–2 页
- 可扩展：分类清单、Sort 字段、Facet 真实联动

## 7. ProductPageAgent

- 目标：生成商品详情页
- 输出文件示例：`products/<slug>.html`（首批共 64 个）
- 固定行为：
  - 注入公共 Header / Footer
  - 面包屑：`Home › <Category> › <Product Title>`
  - 左侧图廊：主图 + 4 张缩略图（缺图时由 `components.js` 生成 SVG 占位）
  - 中间信息：标题（24px Ember 400）/ 星级 + 评论数链接 / 横线 / 价格（28px `#B12704`）/ Bullet 描述 4–6 条
  - 右侧 Buy Box：白卡片，价格、In Stock 绿字、Quantity 下拉、Add to Cart（黄）、Buy Now（橙，跳 login.html）、Add to List（次级）
  - "Customer reviews" 板块：4 条静态评论（用户名、星级、标题、正文、时间）
  - 评论标题/正文也支持双语（`products.json` 内嵌）
- 可扩展：商品字段、评论数量、视频区域

## 8. SearchPageAgent

- 目标：生成搜索结果页
- 输出文件：`search.html`
- 固定行为：
  - 注入公共 Header / Footer
  - 读取 `?q=` 关键字，从 `products.json` 做 title 模糊匹配（不区分大小写）
  - 顶部展示 `1-20 of <N> results for "<q>"`
  - 商品列表样式：左缩略图 + 右标题/星级/价格/描述（更密集的卡片，对应亚马逊搜索结果页风格）
  - 无结果时显示 "No results for ..." + 4 张推荐商品
- 可扩展：搜索字段（扩到 bullets/category）、排序、分页

## 9. CartPageAgent

- 目标：生成购物车页
- 输出文件：`cart.html`
- 固定行为：
  - 注入公共 Header / Footer
  - 读取 `localStorage.cart`，关联 `products.json` 渲染列表（图、标题、In Stock、Quantity 选择器、Delete、Save for later）
  - 右侧 Subtotal 卡片：合计 + Proceed to checkout 黄按钮（→ login.html）
  - 空购物车提示 + "Continue shopping" 链接到首页
- 可扩展：促销码占位、礼品包装勾选、运费估算

## 10. LoginPageAgent

- 目标：生成注册/登录占位页（兼"服务不可用"统一终端页）
- 输出文件：`login.html`
- 固定行为：
  - 注入公共 Header / Footer（Header 简化版，去掉登录入口）
  - 中央卡片：Amazon-Logo 占位 + 大标题 `Service temporarily unavailable` + 副标题 `系统繁忙，请稍后再试。Please try again later.` + "Back to Home" 按钮
  - 卡片底部小字：`If the issue persists, contact our support team.`（链 contact.html）
- 可扩展：客服联系方式

## 11. StaticInfoAgent

- 目标：生成静态信息页（合规检查时常被翻看）
- 输出文件：`about.html`、`contact.html`、`shipping.html`、`returns.html`、`privacy.html`、`terms.html`、`help.html`、`sitemap.html`
- 固定行为：
  - 注入公共 Header / Footer
  - 面包屑：`Home › <Page Title>`
  - 完全静态正文，章节标题 21px 粗体，正文 14px
  - 每页有 `Last updated: <date>` 标注
  - `sitemap.html`：列出整站全部链接（按 Top-level / Categories / Products / Static 分组）
  - `help.html`：FAQ 折叠面板（10–15 条常见问题）
- 可扩展：公司信息、联系方式、政策条文细节

## 附录 A：目录结构

```text
static-eshop-demo/
├── DESIGN.md
├── AGENTS.md
├── README.md
├── index.html
├── search.html
├── cart.html
├── login.html
├── about.html
├── contact.html
├── shipping.html
├── returns.html
├── privacy.html
├── terms.html
├── help.html
├── sitemap.html
├── category/
│   ├── electronics.html
│   ├── home-kitchen.html
│   ├── fashion.html
│   ├── books.html
│   ├── toys-games.html
│   ├── beauty.html
│   ├── sports-outdoors.html
│   └── grocery.html
├── products/
│   └── <slug>.html      # ≈ 64 个
└── assets/
    ├── css/{reset,tokens,main}.css
    ├── js/{i18n,cart,components,service-unavailable}.js
    ├── data/{products.json,i18n.json}
    └── images/placeholder/
```

## 附录 B：后续替换指南

1. **替换商品图**：将真实图按 `assets/images/<slug>.jpg` 命名放入，组件自动覆盖 SVG 占位
2. **新增/修改商品**：编辑 `assets/data/products.json` 即可，分类/详情/搜索/推荐位会自动反映
3. **新增分类**：在 `products.json` 用新 `category` 值，再新增 `category/<slug>.html`（复制现有模板即可）
4. **修改文案**：英文/中文文案统一改 `assets/data/i18n.json`，不要直接改 HTML
