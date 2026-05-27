// Shared "database" — same data, same simulated delays, every strategy.
// Delays are deliberate so streaming/RSC/Suspense demos have something to bite into.

const fs = require('fs');
const path = require('path');

const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8')
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getAllProducts() {
  await sleep(100);
  return data.products;
}

async function getProduct(id) {
  await sleep(100);
  return data.products.find((p) => p.id === id) || null;
}

async function getReviews(id) {
  await sleep(1500); // deliberately slow
  return data.reviewsById[id] || [];
}

async function getRelated(id) {
  await sleep(800); // deliberately slow
  const ids = data.relatedById[id] || [];
  return ids
    .map((rid) => data.products.find((p) => p.id === rid))
    .filter(Boolean);
}

module.exports = { getAllProducts, getProduct, getReviews, getRelated };
