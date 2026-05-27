# Product Page Spec

Every strategy implements **two routes**:

## `/` — Product listing
- Grid of product cards (image + name + price)
- Click any card → navigates to product detail

## `/product/:id` — Product detail
Sections, in render order:

1. **Hero image** (above the fold, this is the LCP element)
2. **Title + price + rating** (above the fold)
3. **Add to cart button** (above the fold, primary INP test)
4. **Description** (~3 paragraphs)
5. **Reviews** (slow: simulate 1500ms data fetch — great Suspense/streaming test)
6. **Related products** (slow: simulate 800ms data fetch)

## Simulated slowness

All data access goes through helpers in `shared/db.js`. Each helper has a configurable `await sleep(ms)` so we can show how streaming strategies pull the slow parts out of the critical path.

| Function | Delay | Purpose |
|---|---|---|
| `getProduct(id)` | 100ms | Fast — primary product data |
| `getReviews(id)` | 1500ms | Slow — Suspense / streaming demo |
| `getRelated(id)` | 800ms | Slow — Suspense / streaming demo |
| `getAllProducts()` | 100ms | For listing page |

## UI rules

- Image dimensions ALWAYS declared (`width` + `height` or `aspect-ratio`) to keep CLS at 0.
- All strategies use the same hero image dimensions: 800×600, served from a placeholder image service.
- Same minimal CSS (defined in `shared/styles.css`) imported per-strategy as needed.

## Measurement points

Per route, capture:
- **TTFB** (time to first byte)
- **FCP** (first contentful paint)
- **LCP** (largest contentful paint)
- **CLS** (cumulative layout shift)
- **TBT** (total blocking time, lab proxy for INP)
- **JS bundle size** (transferred + parsed)
- **HTML size**
- **Time to interactive (TTI)**

Tool: Lighthouse CLI, mobile preset, 3 runs averaged.
