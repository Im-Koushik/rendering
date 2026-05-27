// Server-only data layer for Qwik. routeLoader$ calls below run on the server.
import data from './products.json';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function getAllProducts() { await sleep(100); return data.products; }
export async function getProduct(id: string) {
  await sleep(100);
  return data.products.find((p) => p.id === id) || null;
}
export async function getReviews(id: string) {
  await sleep(1500);
  return (data.reviewsById as Record<string, any[]>)[id] || [];
}
export async function getRelated(id: string) {
  await sleep(800);
  const ids = (data.relatedById as Record<string, string[]>)[id] || [];
  return ids.map((rid) => data.products.find((p) => p.id === rid)).filter(Boolean);
}
