# Quick Start — run the strategies one at a time

Each strategy is fully isolated. To explore one:

```bash
cd <folder>           # e.g. cd 01-mpa
pnpm install          # first time only
pnpm start            # serves on the listed port
```

Open the URL, then in another terminal:

```bash
cd measurements
pnpm bench:ttfb       # quick TTFB comparison (no Chrome needed)
pnpm bench            # full Lighthouse (needs Chrome)
```

The bench scripts auto-skip strategies that aren't running. So you can
benchmark whichever subset you have up.

## Per-strategy port + start commands

| # | Folder | Port | Setup | Run |
|---|---|---|---|---|
| 01 | `01-mpa` | 3001 | `pnpm install` | `pnpm start` |
| 02 | `02-csr` | 3002 | `pnpm install && pnpm build` | `pnpm start` |
| 03 | `03-ssr` | 3003 | `pnpm install && pnpm build` | `pnpm start` |
| 04 | `04-ssg` | 3004 | `pnpm install && pnpm build` | `pnpm preview` |
| 05 | `05-rsc` | 3005 | `pnpm install && pnpm build` | `pnpm start` |
| 06 | `06-isr` | 3006 | `pnpm install && pnpm build` | `pnpm start` |
| 07 | `07-streaming` | 3007 | `pnpm install && pnpm build` | `pnpm start` |
| 08 | `08-islands` | 3008 | `pnpm install && pnpm build` | `pnpm preview` |
| 09 | `09-ppr` | 3009 | `pnpm install && pnpm build` | `pnpm start` |
| 10 | `10-resumability` | 3010 | `pnpm install && pnpm build` | `pnpm preview` |

## Suggested walk-through order (matches the evolution story)

1. **MPA** (01) — see real HTML in view-source, observe high TTFB on `/product/1` (waits for slow data).
2. **CSR** (02) — view-source is empty. Network tab: huge JS chunk before paint.
3. **SSR** (03) — full HTML again, but with JS that hydrates. Notice INP during the hydration window.
4. **SSG** (04) — almost instant TTFB, zero JS. Try `Cmd+Shift+P → Disable JavaScript` — still works perfectly.
5. **ISR** (06) — like SSG, but try `curl` the page, wait 60+ seconds, curl again — second curl regenerates in background.
6. **Streaming SSR** (07) — open DevTools Network → "Streaming Response" — watch the document grow in chunks.
7. **Islands** (08) — view-source: full HTML. Bundle: tiny island JS only.
8. **RSC** (05) — Network tab → look for the `?_rsc=...` payload format on navigations.
9. **PPR** (09) — fastest TTFB + dynamic per-user holes. Read the cookie-based CartBadge in the header.
10. **Resumability** (10) — Network tab: barely any JS at load. Click the button → watch a small JS chunk fetch lazily.

For each, run Lighthouse and note: LCP, FCP, TBT, CLS, JS bytes. The story will become obvious.
