# Try the Look. — Runway Exact Recreation

A pixel-perfect, feature-complete exact recreation of the static export of the Shopify "runway" section called **"Try the Look."**

---

## 🏃 Features & Specifications

- **Page Architecture**:
  - Semantic HTML5 with custom element `<runway-section>`.
  - Design tokens matching Shopify Horizon root variables.
  - Inter 600 embedded via `@font-face` base64 data URI for the header navigation.
  - System font stack `Helvetica, Arial, sans-serif` for body and headings.
  - Transparent-background WebP model cut-outs sit directly on the white stage.
  - All asset URLs use the absolute user deployment `https://reel-ref-try-the-look.vercel.app/assets/...`.
- **Carousel Engine**:
  - **Desktop (≥750px)**: 3D Ring layout with 12 bodies (6 originals + 6 clones), depth perspective, horizon floor line at 36% stage height, and depth blur on outer models.
  - **Mobile (≤749px)**: Classic diagonal walk lineup with progressive staggered spring physics.
  - Auto-advance every 5 seconds with 01–06 progress bar, pause/play toggle, and prev/next arrows.
  - Custom cursor with dynamic lerping inertia ("Drag" over stage, "View" over hero, and small link dot over pins/hit areas).
- **Interactive Lightbox ("View Look")**:
  - FLIP animation growing the model from her exact runway position into the full-size popup.
  - Numbered product pins with pulsing double-ripple halos and glass tooltips.
  - Clicking a pin highlights and auto-scrolls to the matching product card in the right panel.
- **"In This Look" Panel & Local Styling Bag**:
  - Lists the pieces with product thumbnails, vendor line (`Nikey | Password: 1` for shoes, `Nike` for apparel), animated underlines on hover, and swing tags ("New").
  - Plus buttons that expand inline size pickers with pill radios and "Add to bag" confirm actions.
  - "Complete the look" bundle footer ($547.00 → $492.30 with 10% discount) and "Add full look to bag" validation.
  - LocalStorage-backed styling bag (`runway-styling-bag-v3`) with modal shortlist dialog, counter badge, toast alerts, item removal, and text shortlist export (`runway-outfit-shortlist.txt`).

---

## 🚀 How to Run

### Direct Browser Opening
Open either file in Chrome, Edge, Safari, or Firefox:
- **[index.html](file:///C:/Users/A%20Y%20U%20B%20COMPUTERS/.gemini/antigravity/scratch/nike-runway/index.html)**: Standard multi-file build (`style.css` + `app.js`).
- **[standalone.html](file:///C:/Users/A%20Y%20U%20B%20COMPUTERS/.gemini/antigravity/scratch/nike-runway/standalone.html)**: 100% self-contained single file with all CSS, fonts, catalog, and JS inlined.

### Local HTTP Server
```bash
cd "C:\Users\A Y U B COMPUTERS\.gemini\antigravity\scratch\nike-runway"
node server.js
```
Then navigate to: **`http://localhost:3001`**
