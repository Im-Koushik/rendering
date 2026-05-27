# Rendering Strategies — Lighthouse Comparison

Generated: 2026-05-27T20:12:03.455Z
Page: /product/1
Preset: mobile, Slow 4G, 4× CPU slowdown
Median of 3 runs per strategy.

| Strategy | TTFB | FCP | LCP | TBT | TTI | CLS | Speed Index | HTML | JS |
|---|---|---|---|---|---|---|---|---|---|
| **MPA** | 1512 ms | 2264 ms | 3642 ms | 0 ms | 3642 ms | 0.000 | 3460 ms | 4.0 kB | 0.0 kB |
| **CSR** | 1 ms | 1203 ms | 3450 ms | 0 ms | 3450 ms | 0.005 | 1203 ms | 0.8 kB | 53.6 kB |
| **SSR** | 1512 ms | 764 ms | 2733 ms | 0 ms | 2733 ms | 0.000 | 2777 ms | 2.9 kB | 83.6 kB |
| **SSG** | 2 ms | 756 ms | 2776 ms | 0 ms | 2776 ms | 0.000 | 756 ms | 1.6 kB | 0.0 kB |
| **RSC** | 1513 ms | 765 ms | 2757 ms | 1 ms | 2757 ms | 0.000 | 2807 ms | 4.6 kB | 94.9 kB |
| **ISR** | 2 ms | 763 ms | 2773 ms | 0 ms | 2773 ms | 0.000 | 763 ms | 2.9 kB | 83.6 kB |
| **Streaming SSR** | 111 ms | 762 ms | 2781 ms | 0 ms | 2781 ms | 0.000 | 834 ms | 5.9 kB | 94.9 kB |
| **Islands** | 2 ms | 1055 ms | 2909 ms | 0 ms | 2909 ms | 0.000 | 1056 ms | 3.3 kB | 47.2 kB |
| **PPR** | 2 ms | 761 ms | 2943 ms | 23 ms | 2943 ms | 0.000 | 761 ms | 6.7 kB | 151.8 kB |
| **Resumability** | 1511 ms | 1672 ms | 3004 ms | 0 ms | 3004 ms | 0.000 | 3220 ms | 11.3 kB | 95.7 kB |

## Reading the numbers

- **TTFB** — time-to-first-byte. SSG/Islands/PPR shine here; SSR/MPA suffer when slow data is in the critical path.
- **FCP** — first contentful paint. Tracks TTFB closely. CSR's blank HTML penalizes it.
- **LCP** — largest contentful paint (hero image). CSR is worst (waits for JS); SSG best.
- **TBT** — total blocking time. Proxy for INP. High = heavy hydration. RSC/Islands/Qwik beat traditional SSR here.
- **TTI** — time to interactive. End of the critical path.
- **CLS** — layout shift. Should be ~0 for all if image dimensions are declared.
- **JS bytes** — transferred script size. SSG=0, Islands tiny, RSC/Streaming smaller than CSR/SSR.
