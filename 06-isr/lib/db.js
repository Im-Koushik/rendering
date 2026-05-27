import fs from 'node:fs';
import path from 'node:path';

const data = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'products.json'), 'utf8')
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getAllProducts() { await sleep(100); return data.products; }
export async function getProduct(id) { await sleep(100); return data.products.find((p) => p.id === id) || null; }
export async function getReviews(id) { await sleep(1500); return data.reviewsById[id] || []; }
export async function getRelated(id) {
  await sleep(800);
  return (data.relatedById[id] || []).map((r) => data.products.find((p) => p.id === r)).filter(Boolean);
}
