import Link from 'next/link';
import { getAllProducts } from '../lib/db.js';

// getServerSideProps runs on EVERY request. Classic SSR contract:
// fresh data, fresh HTML, paid as TTFB on every visit.
export async function getServerSideProps() {
  const products = await getAllProducts();
  return { props: { products } };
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
