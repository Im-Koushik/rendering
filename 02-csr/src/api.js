// Client-side "API" — same shape as the MPA's server db.js, but runs in the browser.
// The data file is just a static JSON in /public; the sleeps simulate network latency
// so we can compare apples-to-apples across strategies.

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let _cache = null;
async function load() {
  if (_cache) return _cache;
  const res = await fetch('/products.json');
  _cache = await res.json();
  return _cache;
}

export async function getAllProducts() {
  const d = await load();
  await sleep(100);
  return d.products;
}

export async function getProduct(id) {
  const d = await load();
  await sleep(100);
  return d.products.find((p) => p.id === id) || null;
}

export async function getReviews(id) {
  const d = await load();
  await sleep(1500);
  return d.reviewsById[id] || [];
}

export async function getRelated(id) {
  const d = await load();
  await sleep(800);
  const ids = d.relatedById[id] || [];
  return ids
    .map((rid) => d.products.find((p) => p.id === rid))
    .filter(Boolean);
}
