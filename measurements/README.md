# Measurement & Comparison

How to run the benchmarks.

## 0. Install measurement deps

```bash
cd measurements && pnpm install
```

## 1. Start every strategy (different terminal / tab per strategy)

| # | Folder | Port | Commands |
|---|---|---|---|
| 01 | `01-mpa` | 3001 | `pnpm install && pnpm start` |
| 02 | `02-csr` | 3002 | `pnpm install && pnpm build && pnpm start` |
| 03 | `03-ssr` | 3003 | `pnpm install && pnpm build && pnpm start` |
| 04 | `04-ssg` | 3004 | `pnpm install && pnpm build && pnpm preview` |
| 05 | `05-rsc` | 3005 | `pnpm install && pnpm build && pnpm start` |
| 06 | `06-isr` | 3006 | `pnpm install && pnpm build && pnpm start` |
| 07 | `07-streaming` | 3007 | `pnpm install && pnpm build && pnpm start` |
| 08 | `08-islands` | 3008 | `pnpm install && pnpm build && pnpm preview` |
| 09 | `09-ppr` | 3009 | `pnpm install && pnpm build && pnpm start` |
| 10 | `10-resumability` | 3010 | `pnpm install && pnpm build && pnpm preview` |

Each is a separate, isolated app. You do NOT need to start all of them
at once — `bench.mjs` skips any URL that is unreachable.

## 2. Run the curl-based TTFB benchmark (fast, no Chrome required)

```bash
pnpm bench:ttfb
```

Hits `/product/1` 5 times per strategy and prints min/median/max TTFB.
Best for quickly comparing server-side speed.

## 3. Run the full Lighthouse benchmark

```bash
pnpm bench
```

For each reachable strategy, runs Lighthouse (mobile preset, headless Chrome),
3 runs averaged, and writes `REPORT.md` with a comparison table.

## 4. Read `REPORT.md`

That file is your interview cheat-sheet — a single table showing every CWV
across every strategy, with the same code, same data, same delays.
