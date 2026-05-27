# Rendering Strategies — Decision Framework & Interview Prep

The capstone document. Designed to be the single page you reread the night
before an interview.

---

## Part 1 — The unifying mental model

Every rendering strategy is just a different answer to three questions:

| Axis | Choices |
|---|---|
| **Who** does the rendering work? | Build machine · Origin server · CDN edge node · User's browser |
| **When** does the rendering work happen? | Build time · Request time · Interaction time |
| **Where** is the result delivered from? | CDN · Origin · Browser memory |

Memorize this. Every strategy below is just a point in this 3-axis space.

| Strategy | Who | When | Where |
|---|---|---|---|
| MPA | Origin server | Request time | Origin |
| CSR | Browser | Interaction time | Browser (after JS arrives) |
| SSR | Origin server | Request time | Origin |
| SSG | Build machine | Build time | CDN |
| ISR | Build + origin (revalidate) | Build + occasional request | CDN |
| Streaming SSR | Origin | Request time, in chunks | Origin → browser |
| Islands | Build machine | Build (HTML) + browser (small islands) | CDN + browser |
| RSC | Origin | Request time | Origin |
| PPR | Build + origin | Build (shell) + request (holes) | CDN + origin |
| Resumability (Qwik) | Origin (then lazy browser) | Render time + interaction | Origin + lazy browser |

---

## Part 2 — Strategy cheat sheet (one line each)

| Strategy | Killer line — the one sentence that proves you understand it |
|---|---|
| **MPA** | Browser does what browsers were designed to do — request a doc, render a doc. Zero JS, best baseline. |
| **CSR** | Empty HTML, all work in the browser. Bad LCP, great for authenticated app shells where SEO doesn't matter. |
| **SSR** | Server-rendered HTML + client hydration. Solves CSR's LCP problem but introduces the hydration tax. |
| **SSG** | Render at build time, ship static files from a CDN. Best possible TTFB/LCP. Stale by the time you ship. |
| **ISR** | SSG with a TTL — pages regenerate in the background on a schedule or on-demand. |
| **Streaming SSR** | Flush HTML in chunks behind Suspense boundaries. Critical content first, slow data later. |
| **Islands** | Static HTML + hydrate only the interactive bits. Best INP/TBT for content-heavy sites. |
| **RSC** | Server components contribute zero JS to the client. "use client" marks the hydration boundary. |
| **PPR** | Static shell prebuilt at build time + dynamic holes streamed at request time. The synthesis. |
| **Resumability (Qwik)** | No hydration. Server serializes state into HTML; client fetches handler code on demand at click time. |

---

## Part 3 — Decision tree (memorize this)

```
1. Is SEO required?
   ├── NO → CSR is fine (auth-gated apps, dashboards, Figma-like tools)
   └── YES → continue.

2. Does content change per user (personalized)?
   ├── NO → continue.
   │   3a. Does content update rarely (hours+)?
   │       ├── YES → SSG
   │       └── NO (updates often, but on a schedule) → ISR
   │
   └── YES → continue.
       3b. Is the per-user part SMALL (e.g., name in header)?
           ├── YES → PPR (static shell + dynamic holes) ← 2026 frontier
           └── NO → continue.
              4. Does the page have a clear "slow data" section?
                 ├── YES → Streaming SSR
                 └── NO → continue.
                    5. Is the page heavily interactive?
                       ├── YES → RSC (Next.js App Router) OR Resumability (Qwik)
                       └── NO → Islands (Astro) — content-first, small interactive bits.
```

---

## Part 4 — Core Web Vitals → strategy mapping

When an interviewer says "my X is bad, help me debug", these are the moves:

| Symptom | Likely cause | Strategy fix |
|---|---|---|
| Bad LCP, OK INP | CSR (slow first paint, fine after) | Move to SSR/SSG/Streaming |
| OK LCP, bad INP | SSR with heavy hydration (uncanny valley) | Move to RSC, Islands, or Qwik |
| Bad LCP and bad INP | CSR with heavy JS | Move to RSC/PPR + code splitting |
| High TTFB only | Slow data on origin server | Streaming SSR · ISR · Edge SSR · Caching layer |
| High CLS | Late-discovered resources (fonts, images without dims) | Reserve space, declare width/height, font-display |
| Lab fast, field slow | Real-user network/CPU worse than test | Look at CrUX, optimize for p75 not p50 |

---

## Part 5 — Hidden gotchas (the SDE2-distinguishing stuff)

### Hydration mismatches
Server-rendered HTML must match client-rendered output exactly. If your server uses `new Date()` and the client re-renders with a different time, React warns and re-renders. Fix: deterministic SSR + `useEffect` for non-deterministic client logic. Or `suppressHydrationWarning` for tiny benign cases.

### The `'use client'` directive scope
"use client" marks a *file* as the boundary. Anything imported BY that file is treated as client code recursively. Anything ABOVE it (parents) stays server-side. The directive marks where client begins, not what's client.

### `cookies()` / `headers()` / `searchParams` force dynamic rendering
In Next App Router, any one of these makes a route dynamic (request-time). In PPR, they only force the surrounding Suspense boundary to be dynamic — the rest of the page is still static. This is THE whole point of PPR.

### Streaming SSR + Suspense order
A `<Suspense>` boundary streams when its content is ready. If you wrap the whole page, you've gained nothing — wrap *only* the slow sections. The TTFB equals the FAST data's resolve time.

### Bundle size lies
"168 kB JS" sounds fine. But that's *transferred* (gzipped). The browser pays for *parsed* size (4x larger) on every page load. JS bytes are quadratically expensive.

### `next/image` vs `<img>`
`next/image` does automatic resizing, lazy loading, modern formats, and reserves space — eliminates a class of LCP/CLS bugs. Use it for everything except tiny icons and pre-optimized hero images.

### Edge runtime constraints
Edge SSR (Cloudflare Workers, Vercel Edge) runs V8 isolates, not Node. No `fs`, no `Buffer` in some cases, no native modules. You give up Node compat for global low-latency execution.

### View Transitions API + MPA
The browser-native API for smooth page transitions. Suddenly MPAs feel SPA-smooth. Chrome 111+ for same-origin, cross-origin is shipping. This is killing the SPA-is-better argument.

### Speculation Rules API
`<script type="speculationrules">` tells the browser to prerender likely-next URLs. Next visit is instant. Even MPAs can feel like SPAs with this.

### React 19 + Suspense behavior change
React 19 changes how Suspense interacts with sibling boundaries (sequential vs parallel resolution). Subtle — interviewers love this.

### The "waterfall" anti-pattern in RSC
If you await getProduct, then await getReviews(product.id), you've serialized requests. Use Promise.all to parallelize. RSC doesn't auto-parallelize for you.

### Caching layers stack
TTFB is improved by: in-memory cache (Redis) → CDN edge cache → browser cache. Each catches a different population.

### `fetchpriority="high"` and `loading="lazy"` interplay
LCP image: `fetchpriority="high"`, NEVER lazy. Below-fold images: `loading="lazy"`. Wrong combination is one of the top 5 LCP killers.

---

## Part 6 — Common interview questions, with answer skeletons

### Q1. "How would you design Twitter's feed rendering?"

**Frame:** authenticated, personalized, infinite scroll, real-time updates.
- **Shell:** PPR static for the layout — nav, search, branding
- **Feed:** streamed RSC with Suspense for the timeline list
- **Per-tweet:** server components (cheap, no client JS)
- **Interactive bits:** "use client" for compose, like button, retweet menu
- **Real-time:** WebSocket/SSE for new-tweet notifications (not in the rendering layer)
- **Why not SSG?** content is per-user and constantly changing
- **Why not pure CSR?** SEO (link previews, public profiles), first-paint speed

### Q2. "Our LCP is 4.5 seconds. Walk me through how you'd debug it."

1. **Open DevTools → Performance Insights → LCP breakdown.** Identify which of the four sub-phases dominates: TTFB / Resource load delay / Resource load time / Element render delay.
2. If **TTFB high**: server/DB problem. Add caching layer. Consider ISR or move to Edge SSR.
3. If **Resource load delay high**: the image URL is discovered late (often in JS). Inline `<img src>` or `<link rel="preload" as="image" fetchpriority="high">` in the head.
4. If **Resource load time high**: image is too big. Modern formats (AVIF/WebP), responsive `srcset`, CDN resizing.
5. If **Element render delay high**: render-blocking CSS/JS. Inline critical CSS, defer everything else.

### Q3. "Why is RSC better than traditional SSR?"

Three reasons:
- **Smaller bundles.** Server components contribute zero JS to the client. Traditional SSR ships the entire React tree's code, hydrates it all.
- **Direct data access.** Server components can talk to the DB directly — no API layer needed for read-only paths.
- **Granular client boundaries.** `'use client'` lets you ship interactive bits without dragging in their server parents.
The cost: a server is always required, and the mental model is harder.

### Q4. "What's the difference between SSG, ISR, and PPR?"

- **SSG**: rendered once at build, served forever. Updating content = redeploy.
- **ISR**: rendered at build, revalidated on a schedule (or on-demand). Self-healing freshness.
- **PPR**: a *single page* contains BOTH a static shell (built at build time, served instantly) AND dynamic holes (rendered per request, streamed in). The granularity is per-Suspense-boundary.

PPR replaces the historical "decide per-page" choice with "decide per-component."

### Q5. "When would you NOT use Next.js?"

- **Heavily content-driven sites** → Astro (faster JS-out-of-the-box defaults).
- **Hyper-interactive apps where INP is the constraint** → Qwik (resumability beats hydration here).
- **Backend-team-led teams** → htmx + Rails/Django/Phoenix — way less complexity.
- **Pure auth-gated dashboards with no SEO** → CSR-only with Vite — Next.js is overkill.
- **Embedded UIs** → vanilla web components, no framework.

### Q6. "What's wrong with `<script src="/app.js">` in `<head>`?"

It's parser-blocking AND waits for CSSOM AND JS execution blocks parsing. Stalls everything downstream. Fix: add `defer` (executes after parsing, in order) or `async` (executes ASAP, no order). Modern equivalent: `<script type="module">` is defer by default.

### Q7. "How does hydration work, and what's wrong with it?"

Hydration = server renders HTML, client downloads JS, JS walks the existing DOM and re-attaches event handlers + reinstantiates component state.

**What's wrong:**
1. Cost is proportional to *page size*, not interactivity. Big static page = big hydration cost for almost no benefit.
2. Until hydration completes, the page LOOKS interactive but ISN'T. Clicks queue. This is the "uncanny valley."
3. JS executes the same logic the server already ran — duplicate work.

**Solutions:**
- Partial hydration / Islands (only hydrate marked components)
- Selective hydration (React 18 — order by interactivity priority)
- Resumability (Qwik — don't hydrate at all, fetch handlers on click)

### Q8. "What's the difference between INP and FID?"

- **FID** (deprecated 2024): only measured the *first* interaction's INPUT DELAY (input → handler start).
- **INP**: measures EVERY interaction's full path (input delay + processing + presentation), reports the worst.

INP catches problems FID missed. A page where the first click is fast but the tenth click stalls due to memory pressure: FID passes, INP fails.

### Q9. "How would you measure rendering performance in production?"

- **Field data**: `web-vitals` npm package → POST to your analytics. Captures real users. Pair with CrUX for industry baseline.
- **Lab data**: Lighthouse CI on every PR. Catches regressions before merge.
- **Real User Monitoring (RUM)**: Sentry, DataDog, Vercel Speed Insights, etc.
- **Pay attention to p75/p95**, not p50 — a fast median often hides a slow tail.

### Q10. "Pick a rendering strategy for [scenario]. Defend the choice."

Always answer in three parts:
1. **State the constraints**: SEO needed? Personalized? Update frequency? Interactivity?
2. **Walk through the decision tree** (Part 3 above) out loud.
3. **Name the tradeoff you're accepting** — every choice has one. Showing you know the cost is what distinguishes senior candidates.

---

## Part 7 — Buzzword glossary (know what these mean cold)

| Term | One-line definition |
|---|---|
| **Critical rendering path** | Min resources required for first paint: HTML + render-blocking CSS + parser-blocking JS |
| **Hydration** | Client JS walks server-rendered DOM and attaches handlers |
| **Resumability** | Skip hydration; serialize state, lazy-fetch handlers (Qwik) |
| **Selective hydration** | React 18 — prioritize hydration order by user interaction |
| **Islands** | Static HTML with marked-interactive components that get hydrated |
| **Edge runtime** | V8 isolates running on a CDN's network nodes, not Node.js |
| **TTFB / FCP / LCP / INP / CLS / TBT** | The core metrics — see Part 4 |
| **RSC payload** | The serialized server component tree, sent alongside HTML |
| **Speculation rules** | Native browser hint: "prerender these likely-next URLs" |
| **View transitions** | Native browser smooth-transition API for MPAs |
| **Stream + Suspense** | Send HTML in chunks; show fallbacks for unresolved sections |
| **Cache layers** | Browser ↔ CDN ↔ Origin in-mem (Redis) ↔ DB query cache |
| **Stale-while-revalidate** | Serve cached version + fetch fresh in background. ISR's pattern |
| **Layout thrashing** | Read/write/read/write loop forcing N synchronous layouts |
| **Forced sync layout** | JS reading geometry forces an immediate layout calculation |
| **First-class navigation** | Browser-handled, not JS-handled (cf. SPA's intercepted nav) |

---

## Part 8 — How to talk about this in the interview

**Beginner answer** (most candidates): names the strategy. "I'd use Next.js with SSR."

**Senior answer** (you, after this lab): names the strategy + the metric it optimizes + the tradeoff it accepts + a measurement plan.

> "Given the constraints — SEO is required, content is per-user, and reviews
> are a slow dependency — I'd use Streaming SSR with the slow data behind a
> Suspense boundary. That keeps TTFB near baseline by flushing the hero and
> price first, while the reviews stream in over the same response. I'd accept
> a slightly larger initial bundle compared to pure SSG, and I'd verify with
> Lighthouse mobile + RUM on the LCP/INP/TBT triplet. If TBT crept up, the
> next move would be Islands or RSC to shrink the hydration surface."

That's the answer they're listening for.
