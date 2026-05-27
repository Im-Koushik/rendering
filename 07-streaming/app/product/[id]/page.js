import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getReviews, getRelated } from '../../../lib/db.js';
import { AddToCart } from '../../../components/AddToCart';

// =============================================================================
// STRATEGY 07 — STREAMING SSR
// =============================================================================
// We AWAIT only the fast data (product) before returning JSX.
// The slow data (reviews, related) are wrapped in Suspense — Next will
// stream the loading fallbacks in the FIRST HTML flush, then stream the
// resolved content later over the SAME HTTP response.
//
// Compare to classic SSR where the whole response waits 1.5s before any bytes.
// =============================================================================

export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);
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
          <AddToCart />
          <div className="section"><p className="description">{product.description}</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Reviews</h2>
        <Suspense fallback={<ReviewsSkeleton />}>
          <Reviews id={params.id} />
        </Suspense>
      </section>

      <section className="section">
        <h2>Related products</h2>
        <Suspense fallback={<RelatedSkeleton />}>
          <Related id={params.id} />
        </Suspense>
      </section>
    </>
  );
}

async function Reviews({ id }) {
  const reviews = await getReviews(id); // 1500ms — doesn't block the initial flush
  if (reviews.length === 0) return <p style={{ color: 'var(--muted)' }}>No reviews yet.</p>;
  return reviews.map((r) => (
    <div key={r.id} className="review">
      <div className="review-head">
        <span className="review-author">{r.author}</span>
        <span>★ {r.rating} · {r.date}</span>
      </div>
      <p style={{ marginTop: '0.25rem' }}>{r.text}</p>
    </div>
  ));
}

async function Related({ id }) {
  const related = await getRelated(id);
  return (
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
  );
}

function ReviewsSkeleton() {
  return (
    <>
      <div className="skeleton skeleton-line" style={{ width: '90%' }} />
      <div className="skeleton skeleton-line" style={{ width: '70%' }} />
      <div className="skeleton skeleton-line" style={{ width: '80%' }} />
    </>
  );
}
function RelatedSkeleton() {
  return (
    <div className="grid">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card">
          <div className="skeleton skeleton-block" />
          <div className="card-body">
            <div className="skeleton skeleton-line" style={{ width: '80%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
