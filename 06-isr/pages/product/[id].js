import { useState } from 'react';
import Link from 'next/link';
import { getAllProducts, getProduct, getReviews, getRelated } from '../../lib/db.js';

// getStaticPaths declares which dynamic routes get pre-built at build time.
// fallback: 'blocking' = if a request comes in for an un-built id, SSR it once
// and CACHE it for future requests. This is the ISR superpower.
export async function getStaticPaths() {
  const products = await getAllProducts();
  return {
    paths: products.map((p) => ({ params: { id: p.id } })),
    fallback: 'blocking',
  };
}

// getStaticProps with revalidate: 60 = page is regenerated at most every 60s.
// Stale-while-revalidate: visitors during the regeneration window still get
// the old cached version instantly; the *next* visitor sees the fresh one.
export async function getStaticProps({ params }) {
  const [product, reviews, related] = await Promise.all([
    getProduct(params.id),
    getReviews(params.id),
    getRelated(params.id),
  ]);
  if (!product) return { notFound: true, revalidate: 60 };
  return { props: { product, reviews, related }, revalidate: 60 };
}

export default function ProductPage({ product, reviews, related }) {
  const [adding, setAdding] = useState(false);
  return (
    <>
      <section className="detail">
        <div className="hero">
          <img src={product.image} width="800" height="600" alt={product.name} fetchpriority="high" />
        </div>
        <div>
          <h1>{product.name}</h1>
          <div className="rating">★ {product.rating} · {product.reviewCount.toLocaleString()} reviews</div>
          <div className="price">${product.price.toFixed(2)}</div>
          <button className="btn" disabled={adding}
            onClick={() => { setAdding(true); setTimeout(() => setAdding(false), 600); }}>
            {adding ? 'Adding…' : 'Add to cart'}
          </button>
          <div className="section"><p className="description">{product.description}</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Reviews</h2>
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No reviews yet.</p>
        ) : reviews.map((r) => (
          <div key={r.id} className="review">
            <div className="review-head">
              <span className="review-author">{r.author}</span>
              <span>★ {r.rating} · {r.date}</span>
            </div>
            <p style={{ marginTop: '0.25rem' }}>{r.text}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <h2>Related products</h2>
        <div className="grid">
          {related.map((p) => (
            <Link key={p.id} className="card" href={`/product/${p.id}`}>
              <img src={p.image} width="800" height="600" alt={p.name} loading="lazy" />
              <div className="card-body">
                <div className="card-name">{p.name}</div>
                <div className="card-price">${p.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
