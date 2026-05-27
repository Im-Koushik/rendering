// Server-only data layer. Identical shape to shared/db.js but co-located for Next.
import fs from 'node:fs';
import path from 'node:path';

const data = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'products.json'), 'utf8')
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getAllProducts() {
  await sleep(100);
  return data.products;
}
export async function getProduct(id) {
  await sleep(100);
  return data.products.find((p) => p.id === id) || null;
}
export async function getReviews(id) {
  await sleep(1500);
  return data.reviewsById[id] || [];
}
export async function getRelated(id) {
  await sleep(800);
  const ids = data.relatedById[id] || [];
  return ids.map((rid) => data.products.find((p) => p.id === rid)).filter(Boolean);
}
