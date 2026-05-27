// ESM mirror of db.js for strategies using ES modules (Vite, Next.js, Astro).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8')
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
  return ids
    .map((rid) => data.products.find((p) => p.id === rid))
    .filter(Boolean);
}
