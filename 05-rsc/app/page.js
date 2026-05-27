import Link from 'next/link';
import { getAllProducts } from '../lib/db.js';

// Server component (default in App Router). Can be async, can await directly.
// No useState, no useEffect, no event handlers allowed.
export default async function Home() {
  const products = await getAllProducts();
  return (
    <div className="grid">
      {products.map((p) => (
        <Link key={p.id} className="card" href={`/product/${p.id}`}>
          <img src={p.image} width="800" height="600" alt={p.name} loading="lazy" />
          <div className="card-body">
            <div className="card-name">{p.name}</div>
            <div className="card-price">${p.price.toFixed(2)}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
