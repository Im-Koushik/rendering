import Link from 'next/link';
import { getAllProducts } from '../lib/db.js';

// getStaticProps with revalidate = ISR.
// At build time: the page is rendered ONCE and stored as a static file.
// At request time: served from cache (instant TTFB).
// In the background, if the cached page is older than `revalidate` seconds,
// Next regenerates it. Next request gets the fresh version.
export async function getStaticProps() {
  const products = await getAllProducts();
  return { props: { products }, revalidate: 60 };
}

export default function Home({ products }) {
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
