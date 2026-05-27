import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getReviews, getRelated } from '../../../lib/db.js';
import { AddToCart } from '../../../components/AddToCart';

// =============================================================================
// STRATEGY 05 — RSC (React Server Components)
// =============================================================================
// Unlike strategy 07 (Streaming SSR), we DO NOT wrap slow components in Suspense.
// This deliberately mirrors classic SSR's "await everything" pattern so the only
// variable changing is: server-component vs traditional-component model.
//
// What you gain even without streaming:
//   1. Server components contribute ZERO JS to the client bundle.
//   2. db.js is imported here but never reaches the browser (no fs/path leaks).
//   3. The HTML response is normal HTML + a serialized RSC payload that the
//      client uses to reconcile / re-render only when needed.
//
// The "use client" boundary is at AddToCart only. Inspect the network tab in
// the running app — you'll see one small client chunk for the button.
// =============================================================================

export default async function ProductPage({ params }) {
  const [product, reviews, related] = await Promise.all([
    getProduct(params.id),
    getReviews(params.id),
    getRelated(params.id),
  ]);
  if (!product) notFound();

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
          {/* The ONLY client component on the page */}
          <AddToCart />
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
