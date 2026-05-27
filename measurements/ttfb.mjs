// Quick TTFB benchmark using plain http.
// Curl-equivalent — hits each strategy 5 times and prints min/median/max.
// Doesn't need Chrome, runs in seconds.

import { STRATEGIES, PRODUCT_PATH } from './strategies.mjs';

const RUNS = 5;

async function ttfb(url) {
  const start = performance.now();
  const res = await fetch(url, { cache: 'no-store' });
  // TTFB is the time until the FIRST byte. fetch resolves when headers arrive,
  // so timing here is a close proxy.
  const firstByte = performance.now() - start;
  await res.arrayBuffer();
  const total = performance.now() - start;
  return { firstByte, total, status: res.status };
}

async function isReachable(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' }).catch(() =>
      fetch(url, { signal: AbortSignal.timeout(1500) })
    );
    return res.ok || res.status < 500;
  } catch {
    return false;
  }
}

function fmt(ms) { return `${ms.toFixed(0).padStart(5)}ms`; }
function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

console.log('\nTTFB benchmark · 5 runs per strategy · GET /product/1\n');
console.log('Strategy            min     med     max    total(med)   notes');
console.log('─'.repeat(72));

for (const s of STRATEGIES) {
  const url = `http://localhost:${s.port}${PRODUCT_PATH}`;
  const reachable = await isReachable(url);
  if (!reachable) {
    console.log(`${s.name.padEnd(18)} (server not running on :${s.port})`);
    continue;
  }
  const firstBytes = [];
  const totals = [];
  for (let i = 0; i < RUNS; i++) {
    const r = await ttfb(url);
    firstBytes.push(r.firstByte);
    totals.push(r.total);
  }
  const note =
    median(firstBytes) > 1000 ? 'slow data on critical path' :
    median(firstBytes) < 200 ? 'static/cached path' : '';
  console.log(
    `${s.name.padEnd(18)} ${fmt(Math.min(...firstBytes))} ${fmt(median(firstBytes))} ${fmt(Math.max(...firstBytes))}    ${fmt(median(totals))}    ${note}`
  );
}
console.log('');
