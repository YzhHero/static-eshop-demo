// Generates assets/data/products.json with 8 categories x 8 SKUs each = 64 items.
// Run: node scripts/gen-products.js
// Re-run after editing CATEGORIES below to refresh the dataset.

const fs = require("fs");
const path = require("path");

const CATEGORIES = [
  {
    id: "electronics",
    en: "Electronics",
    zh: "电子产品",
    items: [
      { en: "Wireless Bluetooth Headphones Pro", zh: "无线蓝牙耳机 Pro", price: 79.99, rating: 4.5, reviews: 12840 },
      { en: "4K Ultra HD Smart TV 55-inch", zh: "55 英寸 4K 超高清智能电视", price: 449.0, rating: 4.6, reviews: 8412 },
      { en: "Mirrorless Digital Camera Kit", zh: "无反光镜数码相机套装", price: 899.0, rating: 4.7, reviews: 2105 },
      { en: "Portable SSD 1TB USB-C", zh: "便携式固态硬盘 1TB USB-C", price: 119.99, rating: 4.8, reviews: 33012 },
      { en: "Wireless Mechanical Keyboard", zh: "无线机械键盘", price: 89.5, rating: 4.4, reviews: 5621 },
      { en: "Smartphone 256GB Unlocked", zh: "智能手机 256GB 解锁版", price: 699.0, rating: 4.5, reviews: 17220 },
      { en: "Tablet 11-inch Wi-Fi", zh: "11 英寸 Wi-Fi 平板电脑", price: 329.0, rating: 4.4, reviews: 9301 },
      { en: "Smart Watch GPS Fitness Tracker", zh: "智能手表 GPS 健身追踪器", price: 159.0, rating: 4.3, reviews: 14802 },
    ],
  },
  {
    id: "home-kitchen",
    en: "Home & Kitchen",
    zh: "家居厨房",
    items: [
      { en: "Stainless Steel Cookware Set 10-Piece", zh: "不锈钢厨具套装 10 件套", price: 159.99, rating: 4.6, reviews: 5121 },
      { en: "Espresso Machine with Milk Frother", zh: "意式浓缩咖啡机带奶泡器", price: 249.0, rating: 4.5, reviews: 2834 },
      { en: "Memory Foam Pillow Queen 2-Pack", zh: "记忆棉枕头 大号 2 件装", price: 39.99, rating: 4.4, reviews: 12120 },
      { en: "Air Purifier with HEPA Filter", zh: "HEPA 空气净化器", price: 189.0, rating: 4.7, reviews: 8721 },
      { en: "Robot Vacuum Cleaner Mapping", zh: "扫地机器人智能建图", price: 299.0, rating: 4.5, reviews: 13044 },
      { en: "Cordless Stick Vacuum Lightweight", zh: "无线轻便立式吸尘器", price: 179.0, rating: 4.4, reviews: 6620 },
      { en: "Cotton Bed Sheet Set 4-Piece", zh: "纯棉床品四件套", price: 49.99, rating: 4.5, reviews: 21052 },
      { en: "Glass Food Storage Container Set", zh: "玻璃食品保鲜盒套装", price: 34.5, rating: 4.6, reviews: 9810 },
    ],
  },
  {
    id: "fashion",
    en: "Fashion",
    zh: "服饰",
    items: [
      { en: "Men's Classic Slim Fit Oxford Shirt", zh: "男士经典修身牛津衬衫", price: 29.99, rating: 4.3, reviews: 8810 },
      { en: "Women's Lightweight Down Jacket", zh: "女士轻量羽绒服", price: 89.0, rating: 4.5, reviews: 4321 },
      { en: "Unisex Canvas Sneakers", zh: "中性帆布运动鞋", price: 45.0, rating: 4.4, reviews: 18203 },
      { en: "Genuine Leather Wallet Bifold", zh: "真皮双折钱包", price: 34.95, rating: 4.6, reviews: 12001 },
      { en: "Polarized Sunglasses UV400", zh: "偏光太阳镜 UV400", price: 19.99, rating: 4.3, reviews: 7611 },
      { en: "Wool Knit Beanie Hat", zh: "羊毛针织毛线帽", price: 14.99, rating: 4.5, reviews: 4502 },
      { en: "Leather Belt Reversible 1.25-inch", zh: "真皮腰带 双面可用", price: 22.5, rating: 4.4, reviews: 3290 },
      { en: "Athletic Performance Backpack", zh: "运动机能双肩包", price: 39.99, rating: 4.5, reviews: 6710 },
    ],
  },
  {
    id: "books",
    en: "Books",
    zh: "图书",
    items: [
      { en: "The Pragmatic Programmer Anniversary Edition", zh: "程序员修炼之道 周年纪念版", price: 28.99, rating: 4.8, reviews: 9203 },
      { en: "Atomic Habits by James Clear", zh: "原子习惯 James Clear 著", price: 15.49, rating: 4.8, reviews: 88012 },
      { en: "Designing Data-Intensive Applications", zh: "设计数据密集型应用", price: 39.5, rating: 4.7, reviews: 6810 },
      { en: "The Lean Startup Paperback", zh: "精益创业 平装版", price: 12.99, rating: 4.6, reviews: 30210 },
      { en: "Sapiens A Brief History of Humankind", zh: "人类简史", price: 14.99, rating: 4.7, reviews: 41203 },
      { en: "Thinking, Fast and Slow", zh: "思考，快与慢", price: 13.5, rating: 4.6, reviews: 27021 },
      { en: "Clean Code A Handbook of Agile Craftsmanship", zh: "代码整洁之道", price: 32.0, rating: 4.7, reviews: 5202 },
      { en: "Deep Work Rules for Focused Success", zh: "深度工作", price: 14.0, rating: 4.6, reviews: 17820 },
    ],
  },
  {
    id: "toys-games",
    en: "Toys & Games",
    zh: "玩具游戏",
    items: [
      { en: "Wooden Building Blocks 100-Piece Set", zh: "木质积木 100 件套", price: 29.99, rating: 4.7, reviews: 6210 },
      { en: "Remote Control Race Car 1:18", zh: "遥控赛车 1:18", price: 39.95, rating: 4.4, reviews: 8120 },
      { en: "Plush Teddy Bear 18-inch", zh: "毛绒泰迪熊 18 英寸", price: 19.99, rating: 4.8, reviews: 13201 },
      { en: "Board Game Strategy Family Edition", zh: "策略类家庭桌游", price: 34.99, rating: 4.6, reviews: 7402 },
      { en: "Educational STEM Robot Kit", zh: "STEM 教育机器人套装", price: 59.0, rating: 4.5, reviews: 3120 },
      { en: "Plastic Race Track Loop 240-Piece", zh: "塑料轨道车 240 件", price: 44.99, rating: 4.5, reviews: 2901 },
      { en: "1000-Piece Jigsaw Puzzle Landscape", zh: "1000 片风景拼图", price: 16.99, rating: 4.7, reviews: 9821 },
      { en: "Magnetic Tile Building Set 64-Piece", zh: "磁力片积木 64 件", price: 49.99, rating: 4.8, reviews: 5602 },
    ],
  },
  {
    id: "beauty",
    en: "Beauty",
    zh: "美妆个护",
    items: [
      { en: "Hyaluronic Acid Face Serum 30ml", zh: "玻尿酸面部精华 30ml", price: 18.0, rating: 4.5, reviews: 21030 },
      { en: "Vitamin C Brightening Moisturizer", zh: "维生素 C 提亮面霜", price: 22.5, rating: 4.4, reviews: 8920 },
      { en: "Argan Oil Hair Repair Mask", zh: "摩洛哥坚果油修复发膜", price: 14.99, rating: 4.6, reviews: 6701 },
      { en: "Electric Toothbrush Sonic", zh: "声波电动牙刷", price: 49.0, rating: 4.5, reviews: 14210 },
      { en: "Cordless Hair Trimmer Rechargeable", zh: "充电式无线理发器", price: 29.99, rating: 4.4, reviews: 9120 },
      { en: "Daily Mineral Sunscreen SPF 50", zh: "日常物理防晒霜 SPF 50", price: 16.5, rating: 4.5, reviews: 12821 },
      { en: "Matte Liquid Lipstick 4-Color Set", zh: "哑光唇釉四色套装", price: 19.99, rating: 4.3, reviews: 3501 },
      { en: "Bamboo Charcoal Facial Mask 10-Pack", zh: "竹炭面膜 10 片装", price: 12.0, rating: 4.4, reviews: 5410 },
    ],
  },
  {
    id: "sports-outdoors",
    en: "Sports & Outdoors",
    zh: "运动户外",
    items: [
      { en: "Yoga Mat Non-Slip 6mm Eco-Friendly", zh: "瑜伽垫 6mm 防滑环保", price: 24.99, rating: 4.6, reviews: 18120 },
      { en: "Adjustable Dumbbells 25 lb Pair", zh: "可调节哑铃 25 磅 一对", price: 129.0, rating: 4.5, reviews: 4202 },
      { en: "Insulated Water Bottle 32 oz", zh: "保温水壶 32 盎司", price: 19.99, rating: 4.7, reviews: 38201 },
      { en: "Camping Tent 4-Person Waterproof", zh: "4 人防水露营帐篷", price: 89.0, rating: 4.4, reviews: 5610 },
      { en: "Hiking Backpack 40L Multi-Day", zh: "登山背包 40L 多日装", price: 64.99, rating: 4.5, reviews: 8210 },
      { en: "Resistance Bands Set 5-Level", zh: "弹力带 5 阻力套装", price: 14.99, rating: 4.5, reviews: 22011 },
      { en: "Cycling Helmet Adult Adjustable", zh: "成人可调骑行头盔", price: 39.99, rating: 4.4, reviews: 3520 },
      { en: "Running Shoes Trail Cushioned", zh: "越野缓震跑步鞋", price: 79.0, rating: 4.4, reviews: 6810 },
    ],
  },
  {
    id: "grocery",
    en: "Grocery",
    zh: "食品杂货",
    items: [
      { en: "Organic Whole Bean Coffee 2 lb", zh: "有机咖啡豆 2 磅", price: 21.99, rating: 4.7, reviews: 9201 },
      { en: "Extra Virgin Olive Oil 1L", zh: "特级初榨橄榄油 1L", price: 17.5, rating: 4.6, reviews: 4810 },
      { en: "Premium Green Tea Loose Leaf 8 oz", zh: "高品质散叶绿茶 8 盎司", price: 14.99, rating: 4.5, reviews: 3210 },
      { en: "Manuka Honey 500g Raw", zh: "麦卢卡蜂蜜 500g 原蜜", price: 29.99, rating: 4.7, reviews: 5210 },
      { en: "Plant Protein Powder Vanilla 2 lb", zh: "植物蛋白粉 香草味 2 磅", price: 36.99, rating: 4.4, reviews: 7102 },
      { en: "Mixed Nuts Assorted 32 oz", zh: "什锦坚果 32 盎司", price: 22.0, rating: 4.6, reviews: 11502 },
      { en: "Dark Chocolate 72% Cacao 12-Pack", zh: "72% 黑巧克力 12 块装", price: 19.99, rating: 4.5, reviews: 6320 },
      { en: "Greek Yogurt Variety Pack 8-Cup", zh: "希腊酸奶混合装 8 杯", price: 11.99, rating: 4.5, reviews: 2810 },
    ],
  },
];

const BULLET_TEMPLATES = {
  en: [
    "Premium materials carefully selected for everyday durability and a refined feel in hand.",
    "Designed with attention to detail so every interaction stays smooth and reliable.",
    "Compatible with most modern setups; works out of the box with no extra configuration.",
    "Backed by a 1-year limited warranty and friendly customer support.",
    "Independently tested against industry standards for safety and consistent performance.",
  ],
  zh: [
    "选用优质材料，兼顾日常耐用与精致手感。",
    "细节处经过精心打磨，每一次使用都顺畅可靠。",
    "兼容主流场景，开箱即用，无需额外配置。",
    "提供 1 年有限保修与友好的客户支持。",
    "通过行业标准独立测试，确保安全与稳定的表现。",
  ],
};

const REVIEW_TEMPLATES = [
  { author_en: "Daniel R.", author_zh: "陈先生", title_en: "Exactly as described", title_zh: "与描述完全一致", body_en: "Quality is even better than the pictures. Shipping was fast and the packaging was solid. Would buy again.", body_zh: "实物比图片还要好，发货速度快，包装结实。会再次购买。", rating: 5, date: "Reviewed in the United States on January 14, 2026" },
  { author_en: "Maria S.", author_zh: "李女士", title_en: "Great value for money", title_zh: "物超所值", body_en: "Was hesitant given the price but ended up very impressed. Has held up well over two months of daily use.", body_zh: "看价格本来有点犹豫，最后非常满意。两个月日常使用下来依然可靠。", rating: 4, date: "Reviewed in the United Kingdom on December 28, 2025" },
  { author_en: "Kenji T.", author_zh: "王同学", title_en: "Solid build, minor nitpicks", title_zh: "整体扎实，有小瑕疵", body_en: "Build quality is great. Only complaint is the manual is light on detail. Otherwise a recommended pick.", body_zh: "做工不错，唯一缺点是说明书略简单。其他方面值得推荐。", rating: 4, date: "Reviewed in Japan on November 19, 2025" },
  { author_en: "Aisha N.", author_zh: "赵先生", title_en: "Met my expectations", title_zh: "符合预期", body_en: "Does what it says on the box. Nothing flashy, everything functional. Good for the asking price.", body_zh: "和描述一致，没有花哨设计但很实用，相对于价格来说很值得。", rating: 5, date: "Reviewed in Canada on October 03, 2025" },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function generate() {
  const out = { categories: [], products: [] };
  let counter = 1;
  for (const cat of CATEGORIES) {
    out.categories.push({ id: cat.id, en: cat.en, zh: cat.zh });
    for (const item of cat.items) {
      const id = `sku-${String(counter).padStart(3, "0")}`;
      const slug = slugify(item.en);
      const product = {
        id,
        slug,
        category: cat.id,
        title: { en: item.en, zh: item.zh },
        brand: { en: "DemoBrand", zh: "Demo 品牌" },
        price: item.price,
        currency: "USD",
        rating: item.rating,
        reviews: item.reviews,
        in_stock: true,
        bullets: {
          en: BULLET_TEMPLATES.en.slice(0, 5),
          zh: BULLET_TEMPLATES.zh.slice(0, 5),
        },
        review_items: REVIEW_TEMPLATES,
        image: `assets/images/${slug}.jpg`,
      };
      out.products.push(product);
      counter += 1;
    }
  }
  const target = path.join(__dirname, "..", "assets", "data", "products.json");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(out, null, 2) + "\n");
  console.log(`wrote ${out.products.length} products in ${out.categories.length} categories -> ${target}`);
}

generate();
