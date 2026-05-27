# Rendering Strategies Lab

A hands-on master class in web rendering strategies. The same product page, rebuilt in every major strategy, measured against the same metrics.

## The product page

A small e-commerce product detail page with:
- Hero image (LCP target)
- Name, price, rating
- Description
- Add-to-cart button (interactivity / INP target)
- Reviews section (slow data → great Suspense/streaming demo)
- Related products (slow data → another streaming demo)

Same data, same UI, every strategy. See `shared/products.json`.

## The strategies

| # | Folder | Strategy | Tool | What it teaches |
|---|---|---|---|---|
| 1 | `01-mpa` | Multi-Page App | Express + EJS | The baseline. Server renders HTML, browser does the rest. |
| 2 | `02-csr` | Client-Side Rendering | Vite + React | Empty HTML, browser builds everything. SPA. |
| 3 | `03-ssr` | Server-Side Rendering | Next.js Pages Router | Server renders on every request, browser hydrates. |
| 4 | `04-ssg` | Static Site Generation | Astro | Pre-render at build, ship static files. |
| 5 | `05-rsc` | React Server Components | Next.js App Router | Server-only components, client islands by opt-in. |
| 6 | `06-isr` | Incremental Static Regen | Next.js | SSG + scheduled revalidation. |
| 7 | `07-streaming` | Streaming SSR | Next.js + Suspense | Server flushes HTML in chunks. |
| 8 | `08-islands` | Islands Architecture | Astro with React | Selectively hydrated interactive components. |
| 9 | `09-ppr` | Partial Prerendering | Next.js 15 | Static shell + dynamic streamed holes. |
| 10 | `10-resumability` | Resumability | Qwik | No hydration — serialize state, resume on click. |

## How to compare

Each strategy runs on a different port. The `measurements/` folder contains Lighthouse runs and a final comparison table.

## Decision framework

See `measurements/decision-framework.md` (written after the lab is complete).
