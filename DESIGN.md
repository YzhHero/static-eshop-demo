# Design System Inspired by Amazon

## 1. Visual Theme & Atmosphere

Amazon's web interface is the archetypal "everything store" — a high-density, information-rich shelf that prioritizes scannability, trust signals, and conversion over visual minimalism. The palette is light and neutral (`#FFFFFF` page surfaces over an `#EAEDED` page background) so that product photography, prices, ratings, and Prime badges become the visual focus. The signature **Amazon Orange** (`#FF9900`) and the warm **Yellow** (`#FEBD69` / `#FFD814`) act as the only two consumer-facing accent colors, applied almost exclusively to "next-step" controls: the search submit, "Add to Cart", "Buy Now", and the carousel arrows.

The chrome is built around two stacked dark navigation bars — the primary nav (`#131921`, near-black blue) and the secondary nav (`#232F3E`, dark slate) — that frame the page like a department-store header and a category aisle marker. Inside the page, the surface is uncompromisingly white with sharp 1px gray borders (`#DDD`), generous use of underlined links in teal (`#007185`), and bold red prices (`#B12704`). Hover never inverts colors; it lifts the underline, brightens the orange, or applies a faint 1px outline (`#C7C7C7`).

What makes Amazon recognizable is its **functional density**: small typography (`13px`–`14px` body), tight line-heights, no gradients, no decorative illustrations, no large hero whitespace. Every pixel sells. The result is a UI that feels less like a "designed product" and more like a global commerce infrastructure — purposefully utilitarian, deeply trusted, and built to be read at a glance from any device.

**Key Characteristics:**
- Light, neutral surfaces (`#FFFFFF` cards over `#EAEDED` page) — content-first, low-chrome
- Dual dark navigation bars (`#131921` primary + `#232F3E` secondary) — department-store framing
- Amazon Orange (`#FF9900`) and Yellow (`#FEBD69` / `#FFD814`) as the only two accent colors
- Teal underlined links (`#007185`) hovering to warm orange (`#C7511F`)
- Red bold prices (`#B12704`) and a green "In Stock" status (`#007600`)
- Amazon Ember font with deep system fallback stack
- High information density — `13px`–`14px` body, tight 1.3 line-height
- Sharp 1px borders (`#DDD`), 3–7px radii — no rounded pillows, no gradients
- Five-star yellow ratings as a primary trust signal repeated on every card

## 2. Color Palette & Roles

### Primary Brand
- **Amazon Orange** (`#FF9900`): Logo wordmark, carousel arrows, marketing highlights
- **Search Yellow** (`#FEBD69`): Search submit button, primary "next-step" surfaces
- **Cart Yellow** (`#FFD814`): "Add to Cart" button background (border `#FCD200`)
- **Buy Orange** (`#FFA41C`): "Buy Now" button background (border `#FF8F00`)
- **Nav Dark** (`#131921`): Primary top navigation bar
- **Nav Sub** (`#232F3E`): Secondary sub-navigation bar
- **Footer Top** (`#37475A`): Footer upper section
- **Footer Bottom** (`#131A22`): Footer lower section

### Backgrounds
- **Page** (`#EAEDED`): Default page background between cards
- **Card** (`#FFFFFF`): Product cards, panels, dialogs, content containers
- **Subtle** (`#F7F7F7`): Striping, table headers, sub-panels
- **Hover Tint** (`#F7FAFA`): Card hover background

### Text
- **Primary** (`#0F1111`): Body, titles, prices
- **Secondary** (`#565959`): Metadata, helper text, breadcrumb separators
- **Muted** (`#888C8C`): Disabled, placeholder, captions
- **Link** (`#007185`): Default link teal
- **Link Hover** (`#C7511F`): Hovered link orange
- **Price Red** (`#B12704`): Sale price, deal price
- **Discount Red** (`#CC0C39`): "Save X%" badges, limited-deal labels

### Semantic
- **Stock Green** (`#007600`): "In Stock" status text
- **Warning Orange** (`#C45500`): "Only N left in stock" warnings
- **Prime Blue** (`#00A8E1`): Prime checkmark / Prime badge

### Borders
- **Default** (`#DDD`): Card and divider borders
- **Strong** (`#888C8C`): Input borders, table borders
- **Focus** (`#E77600`): Input focus ring (orange)

### Shadows
- **Card** (`rgba(15,17,17,0.15) 0px 2px 5px 0px`): Card lift on hover
- **Dropdown** (`rgba(0,0,0,0.2) 0px 4px 14px`): Mega-menu, dropdowns
- **Button Inset** (`inset 0 1px 0 0 #FFFFFF80`): Subtle highlight on yellow buttons

## 3. Typography Rules

### Font Families
- **Primary**: `"Amazon Ember", "Amazon Ember Arabic", "Helvetica Neue", Helvetica, Arial, sans-serif`
- **Fallback CJK**: `"Hiragino Sans GB", "Microsoft YaHei", "PingFang SC", sans-serif` (Amazon Ember does not ship CJK glyphs)
- **Mono (rare)**: `"SF Mono", Menlo, Consolas, monospace` (used for ASINs, order IDs)

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Page Title (PDP) | Ember | 24px (1.50rem) | 400 | 1.30 | normal | Product detail H1 |
| Section Heading | Ember | 21px (1.31rem) | 700 | 1.30 | normal | "Customers also bought" |
| Sub-Heading | Ember | 18px (1.13rem) | 700 | 1.30 | normal | Card titles |
| Body Bold | Ember | 14px (0.88rem) | 700 | 1.40 | normal | Emphasized text |
| Body | Ember | 14px (0.88rem) | 400 | 1.40 | normal | Default body |
| Compact | Ember | 13px (0.81rem) | 400 | 1.35 | normal | Metadata, list items |
| Small | Ember | 12px (0.75rem) | 400 | 1.50 | normal | Helper text |
| Price Lg | Ember | 28px (1.75rem) | 400 | 1.00 | normal | Buy-box price |
| Price Sm | Ember | 18px (1.13rem) | 400 | 1.00 | normal | Card price |
| Caption | Ember | 12px (0.75rem) | 400 | 1.50 | normal | Footer columns |
| Link | Ember | 14px (0.88rem) | 400 | 1.40 | normal | Teal underline on hover |
| Button | Ember | 13px (0.81rem) | 400 | 1.00 | normal | Yellow / Orange CTAs |

### Principles
- **Compact and scannable**: `13px`–`14px` body is intentional — Amazon assumes lots of products to compare on a single screen.
- **Weight contrast over size contrast**: A `14px` bold + `14px` regular pair carries most of the hierarchy.
- **Prices use lighter weight at larger size**: The `28px` price uses weight `400`, not `700`, because the **red** does the emphasis.
- **No uppercase, no letter-spacing**: Unlike app-style UI, Amazon buttons read like natural language ("Add to Cart"), no all-caps.
- **Underline reserved for links on hover**: Body text is never underlined; the appearance of an underline = "this is a link".

## 4. Component Stylings

### Buttons

**Add to Cart (Yellow)**
- Background: `#FFD814`
- Border: `1px solid #FCD200`
- Text: `#0F1111`, 13px, weight 400
- Padding: `8px 11px`
- Radius: `8px`
- Shadow: `inset 0 1px 0 0 rgba(255,255,255,0.5)`
- Hover: background `#F7CA00`, border `#F2C200`

**Buy Now (Orange)**
- Background: `#FFA41C`
- Border: `1px solid #FF8F00`
- Text: `#0F1111`, 13px
- Padding: `8px 11px`
- Radius: `8px`
- Hover: background `#FA8900`

**Secondary (Light)**
- Background: `linear-gradient(to bottom, #F7F8FA, #E7E9EC)`
- Border: `1px solid #ADB1B8 #A2A6AC #8D9096`
- Text: `#0F1111`, 13px
- Padding: `6px 10px`
- Radius: `3px`
- Hover: background lightens; border `#E77600` on focus

**Search Submit**
- Background: `#FEBD69`
- Text: `#0F1111`
- Width: 45px (icon only)
- Radius: `0 4px 4px 0` (right side of search input)
- Hover: `#F3A847`

### Cards (Product Card)
- Background: `#FFFFFF`
- Border: none by default, `1px solid transparent` reserved
- Padding: `12px`
- Radius: `4px`
- Title: 18px bold (`#0F1111`), 2-line truncate
- Image area: square, `contain` fit, `#FFFFFF` background
- Hover: shadow `rgba(15,17,17,0.15) 0 2px 5px`, no scale
- Star rating: 5 yellow stars (`#FFA41C` filled, `#E7E7E7` empty) + review count link

### Inputs
- Background: `#FFFFFF`
- Border: `1px solid #888C8C`
- Radius: `3px`
- Padding: `6px 8px`
- Focus: `box-shadow: 0 0 3px 2px rgba(228,121,17,0.5)`, border `#E77600`

### Search Bar (Header)
- Combined unit: `<select | input | submit>` flush, radius `4px`
- Left dropdown: `#F3F3F3` bg, `#0F1111` text, 12px
- Middle input: `#FFFFFF`, 15px
- Right submit: `#FEBD69` with magnifier glyph
- Focus state on whole bar: 3px golden glow

### Navigation
- **Primary nav** (`#131921`): Logo / address picker / search bar / language picker / account / orders / cart. Items hover with `1px solid #FFFFFF` outline (no background change).
- **Sub nav** (`#232F3E`): All-menu (hamburger), Today's Deals, Customer Service, Registry, Gift Cards, Sell. Items hover identically.
- **Footer top** (`#37475A`): "Back to top" full-width band.
- **Footer body** (`#232F3E`): 4-column link table.
- **Footer bottom** (`#131A22`): copyright + secondary mini-links.

### Breadcrumb
- 13px, `#565959` text, `›` separator, last segment bold black

### Pagination
- `< Previous | 1 | 2 | 3 | ... | Next >` row, active page `bold #0F1111`, others teal links

### Star Rating
- 5 SVG stars, fill `#FFA41C`, half-star supported, height 16px

## 5. Layout Principles

### Spacing System
- Base unit: 4px
- Scale: 2 / 4 / 6 / 8 / 12 / 14 / 16 / 20 / 24 / 32 / 40 / 48

### Grid & Container
- Max content width: `1500px` (centered)
- Side padding: `18px` desktop, `10px` mobile
- Product grid: `repeat(auto-fill, minmax(220px, 1fr))`, gap `14px`
- Two-column product detail: left gallery `40%`, right buy-box `25%`, center info `35%` (`14px` gutter)
- Category page: left filter rail `260px` + right grid

### Whitespace Philosophy
- **Density wins**: Amazon's edges are tight. Cards touch with `14px` gaps, not `32px`. Headlines sit `8px` above paragraphs. This is intentional: more SKUs above the fold = more conversion.
- **White surface as breathing**: Whitespace comes from the white card itself, not gaps between elements.

### Border Radius Scale
- Sharp (2px): Badges, table cells
- Subtle (3–4px): Inputs, secondary buttons, image containers
- Standard (7–8px): CTAs (Add to Cart / Buy Now), buy box
- Pill (100px): Tag chips, filter pills (rare)
- Circle (50%): Avatars, "1 / 5" carousel indicator

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Base | `#EAEDED` page | Default page background |
| Surface | `#FFFFFF` card | Product cards, panels, buy box |
| Elevated | `rgba(15,17,17,0.15) 0 2px 5px` | Card hover, sticky buy box |
| Dropdown | `rgba(0,0,0,0.2) 0 4px 14px` | Mega-menu, address picker, account flyout |
| Modal | `rgba(0,0,0,0.4) full overlay` | Sign-in modal (we use as full-page placeholder) |
| Button Inset | `inset 0 1px 0 0 rgba(255,255,255,0.5)` | Highlights on Add-to-Cart / Buy-Now |

**Shadow Philosophy**: Amazon uses shadow extremely sparingly. The default state of a card is *flat against the page* with **no** shadow; shadow only appears on hover or for floating menus. This restraint reinforces the "shelf of goods" metaphor — products lie flat on a table, not levitating.

## 7. Do's and Don'ts

### Do
- Keep the page background `#EAEDED` and cards `#FFFFFF` — the contrast does the layout work
- Use Amazon Orange / Yellow only for **next-step controls** (search, add-to-cart, buy-now, carousel arrows)
- Use red (`#B12704`) for prices and savings — it is the conversion color
- Use teal (`#007185`) for links, hovering to `#C7511F`
- Show star ratings on every card — they are non-decorative trust signals
- Keep body at `13px`–`14px` — anything larger feels off-brand
- Use 1px gray borders (`#DDD`) over shadows for separation
- Stack two dark nav bars (`#131921` + `#232F3E`) — this is the recognizable header

### Don't
- Don't use rounded pillows (`>10px` radius) on cards — only CTAs get `8px`
- Don't use gradients on backgrounds or cards — only on secondary buttons (very light)
- Don't add decorative illustrations or 3D depth — Amazon is photographic
- Don't use uppercase or letter-spacing on buttons — natural sentence case
- Don't make whitespace generous — density is the design
- Don't tint cards on hover beyond the faintest `#F7FAFA`
- Don't apply the orange to text or backgrounds for decoration — it is a CTA color only

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile Small | < 480px | Single-column grid, collapsed nav |
| Mobile | 480–768px | 2-column product grid, hamburger nav |
| Tablet | 768–1024px | 3-column grid, persistent search |
| Desktop | 1024–1280px | 4-column grid, sub-nav visible |
| Large Desktop | > 1280px | 5–6 column grid, full chrome |

### Collapsing Strategy
- Primary nav: search bar shrinks; account/orders/cart icons remain
- Sub-nav: scrolls horizontally on mobile
- Category page filter rail: becomes a top "Filter" button opening a sheet
- Product grid: 6 → 5 → 4 → 3 → 2 → 1 columns
- Buy box: pinned to right on desktop, stacked below image gallery on mobile
- Footer: 4 columns → 2 columns → 1 column accordion

## 9. Agent Prompt Guide

### Quick Color Reference
- Page background: `#EAEDED`
- Card surface: `#FFFFFF`
- Primary text: `#0F1111`
- Secondary text: `#565959`
- Link: `#007185` (hover `#C7511F`)
- Price: `#B12704`
- Amazon Orange: `#FF9900`
- Cart Yellow: `#FFD814`
- Buy Orange: `#FFA41C`
- Nav Dark: `#131921`
- Sub-nav: `#232F3E`
- Border: `#DDD`

### Example Component Prompts
- "Create a white product card: 12px padding, 4px radius, 1px transparent border, hover shadow `rgba(15,17,17,0.15) 0 2px 5px`. Title 18px Ember bold #0F1111 truncated to 2 lines. 5-yellow-star rating row, then 12px gray review count link `(1,284)`. Price `$79.99` 18px in #B12704."
- "Design the Add-to-Cart button: 8px radius, #FFD814 background, 1px solid #FCD200 border, 8px 11px padding, 13px #0F1111 text 'Add to Cart' (sentence case, no uppercase)."
- "Build the dual nav header: top bar #131921 with logo + address picker + search (yellow #FEBD69 submit) + language + account + orders + cart; sub-bar #232F3E with All-menu (hamburger) + Today's Deals + Customer Service + Registry + Gift Cards + Sell. Every item hovers with a 1px white outline only."
- "Create the buy box: white card 4px radius 1px #DDD border, 12px 18px padding. Price 28px #B12704 on top, green 'In Stock' #007600, yellow Add-to-Cart, orange Buy-Now stacked, 8px gap."
- "Footer: top band #37475A 'Back to top', body band #232F3E with 4 columns of teal links (#DDD text, hover underline), bottom band #131A22 with copyright in #999."

### Iteration Guide
1. Start with `#EAEDED` page and `#FFFFFF` cards — the shelf foundation
2. Stack the two dark nav bars — without them it doesn't read as Amazon
3. Apply Orange/Yellow only to next-step controls — never as decoration
4. Red (`#B12704`) for every price — this is the conversion accent
5. 1px `#DDD` borders > shadows for separation
6. 13–14px body, tight 1.3–1.4 line-height — resist making it bigger
7. Star ratings on every product card — they are trust, not ornament
