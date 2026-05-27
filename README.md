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

## Performance measurements

| Strategy | TTFB | FCP | LCP | TBT | TTI | CLS | Speed Index | HTML | JS |
|---|---|---|---|---|---|---|---|---|---|
| MPA | 1512 ms | 2264 ms | 3642 ms | 0 ms | 3642 ms | 0.000 | 3460 ms | 4.0 kB | 0.0 kB |
| CSR | 1 ms | 1203 ms | 3450 ms | 0 ms | 3450 ms | 0.005 | 1203 ms | 0.8 kB | 53.6 kB |
| SSR | 1512 ms | 764 ms | 2733 ms | 0 ms | 2733 ms | 0.000 | 2777 ms | 2.9 kB | 83.6 kB |
| SSG | 2 ms | 756 ms | 2776 ms | 0 ms | 2776 ms | 0.000 | 756 ms | 1.6 kB | 0.0 kB |
| RSC | 1513 ms | 765 ms | 2757 ms | 1 ms | 2757 ms | 0.000 | 2807 ms | 4.6 kB | 94.9 kB |
| ISR | 2 ms | 763 ms | 2773 ms | 0 ms | 2773 ms | 0.000 | 763 ms | 2.9 kB | 83.6 kB |
| Streaming SSR | 111 ms | 762 ms | 2781 ms | 0 ms | 2781 ms | 0.000 | 834 ms | 5.9 kB | 94.9 kB |
| Islands | 2 ms | 1055 ms | 2909 ms | 0 ms | 2909 ms | 0.000 | 1056 ms | 3.3 kB | 47.2 kB |
| PPR | 2 ms | 761 ms | 2943 ms | 23 ms | 2943 ms | 0.000 | 761 ms | 6.7 kB | 151.8 kB |
| Resumability | 1511 ms | 1672 ms | 3004 ms | 0 ms | 3004 ms | 0.000 | 3220 ms | 11.3 kB | 95.7 kB |

## How to compare

Each strategy runs on a different port. The `measurements/` folder contains Lighthouse runs and a final comparison table.

## Decision framework

See `measurements/decision-framework.md` (written after the lab is complete).
