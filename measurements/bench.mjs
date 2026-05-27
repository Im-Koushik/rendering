// Full Lighthouse benchmark. Launches headless Chrome, runs Lighthouse against
// each reachable strategy with the mobile preset, takes the median of 3 runs,
// and writes REPORT.md with a comparison table.

import fs from 'node:fs';
import path from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { STRATEGIES, PRODUCT_PATH } from './strategies.mjs';

const RUNS = 3;
const RESULTS_DIR = path.join(import.meta.dirname || '.', 'results');
fs.mkdirSync(RESULTS_DIR, { recursive: true });

async function isReachable(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
    return res.status < 500;
  } catch { return false; }
}

async function runLighthouse(url, port) {
  const result = await lighthouse(url, {
    port,
    output: 'json',
    logLevel: 'error',
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75 },
    throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 }, // Slow 4G + 4x CPU slowdown
    onlyCategories: ['performance'],
  });
  return result?.lhr;
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const allResults = [];

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });
console.log(`Chrome launched on port ${chrome.port}\n`);

for (const s of STRATEGIES) {
  const url = `http://localhost:${s.port}${PRODUCT_PATH}`;
  if (!(await isReachable(url))) {
    console.log(`SKIP ${s.name.padEnd(18)} (server not running on :${s.port})`);
    continue;
  }
  console.log(`RUN  ${s.name.padEnd(18)} ${url}`);

  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    process.stdout.write(`  run ${i + 1}/${RUNS}…`);
    const t = Date.now();
    const lhr = await runLighthouse(url, chrome.port);
    if (!lhr) { process.stdout.write(' FAILED\n'); continue; }
    const a = lhr.audits;
    runs.push({
      lcp: a['largest-contentful-paint']?.numericValue,
      fcp: a['first-contentful-paint']?.numericValue,
      cls: a['cumulative-layout-shift']?.numericValue,
      tbt: a['total-blocking-time']?.numericValue,
      tti: a['interactive']?.numericValue,
      ttfb: a['server-response-time']?.numericValue,
      speedIndex: a['speed-index']?.numericValue,
      jsBytes: a['network-requests']?.details?.items
        ?.filter((i) => i.resourceType === 'Script')
        ?.reduce((acc, i) => acc + (i.transferSize || 0), 0) || 0,
      htmlBytes: a['network-requests']?.details?.items
        ?.filter((i) => i.resourceType === 'Document')
        ?.reduce((acc, i) => acc + (i.transferSize || 0), 0) || 0,
    });
    process.stdout.write(` done in ${((Date.now() - t) / 1000).toFixed(1)}s\n`);
  }

  if (runs.length === 0) continue;

  const agg = {
    strategy: s.name,
    short: s.short,
    lcp: median(runs.map((r) => r.lcp)),
    fcp: median(runs.map((r) => r.fcp)),
    cls: median(runs.map((r) => r.cls)),
    tbt: median(runs.map((r) => r.tbt)),
    tti: median(runs.map((r) => r.tti)),
    ttfb: median(runs.map((r) => r.ttfb)),
    speedIndex: median(runs.map((r) => r.speedIndex)),
    jsBytes: median(runs.map((r) => r.jsBytes)),
    htmlBytes: median(runs.map((r) => r.htmlBytes)),
  };
  allResults.push(agg);
  fs.writeFileSync(path.join(RESULTS_DIR, `${s.short}.json`), JSON.stringify({ runs, agg }, null, 2));
}

await chrome.kill();

// ---- write REPORT.md ----
const fmtMs = (n) => (n == null ? '—' : `${Math.round(n)} ms`);
const fmtKb = (n) => (n == null ? '—' : `${(n / 1024).toFixed(1)} kB`);
const fmtCls = (n) => (n == null ? '—' : n.toFixed(3));

const header = `| Strategy | TTFB | FCP | LCP | TBT | TTI | CLS | Speed Index | HTML | JS |
|---|---|---|---|---|---|---|---|---|---|`;
const rows = allResults.map((r) =>
  `| **${r.strategy}** | ${fmtMs(r.ttfb)} | ${fmtMs(r.fcp)} | ${fmtMs(r.lcp)} | ${fmtMs(r.tbt)} | ${fmtMs(r.tti)} | ${fmtCls(r.cls)} | ${fmtMs(r.speedIndex)} | ${fmtKb(r.htmlBytes)} | ${fmtKb(r.jsBytes)} |`
);

const md = `# Rendering Strategies — Lighthouse Comparison

Generated: ${new Date().toISOString()}
Page: ${PRODUCT_PATH}
Preset: mobile, Slow 4G, 4× CPU slowdown
Median of ${RUNS} runs per strategy.

${header}
${rows.join('\n')}

## Reading the numbers

- **TTFB** — time-to-first-byte. SSG/Islands/PPR shine here; SSR/MPA suffer when slow data is in the critical path.
- **FCP** — first contentful paint. Tracks TTFB closely. CSR's blank HTML penalizes it.
- **LCP** — largest contentful paint (hero image). CSR is worst (waits for JS); SSG best.
- **TBT** — total blocking time. Proxy for INP. High = heavy hydration. RSC/Islands/Qwik beat traditional SSR here.
- **TTI** — time to interactive. End of the critical path.
- **CLS** — layout shift. Should be ~0 for all if image dimensions are declared.
- **JS bytes** — transferred script size. SSG=0, Islands tiny, RSC/Streaming smaller than CSR/SSR.
`;

fs.writeFileSync(path.join(import.meta.dirname || '.', 'REPORT.md'), md);
console.log('\nWrote REPORT.md');
