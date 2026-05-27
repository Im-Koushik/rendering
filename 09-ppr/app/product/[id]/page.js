import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, getReviews, getRelated } from '../../../lib/db.js';
import { AddToCart } from '../../../components/AddToCart';

// =============================================================================
// STRATEGY 09 — PARTIAL PRERENDERING (PPR)
// =============================================================================
// PPR is the synthesis of all prior strategies:
//
//   1. At build time, Next renders this page WITH FALLBACKS shown for the
//      Suspense boundaries. The result is a static HTML "shell" cached on the CDN.
//      The static shell ships in milliseconds (best possible TTFB).
//
//   2. At request time, Next streams the dynamic content into the Suspense
//      "holes" — the reviews, the related products, the cart badge in the
//      header. Each hole has its own dynamic data source.
//
//   3. The user sees: instant static shell → fallbacks → streamed content.
//
// This is the rendering frontier as of 2026. SSG's TTFB + SSR's freshness +
// streaming's chunked delivery, in one page.
// =============================================================================

export async function generateStaticParams() {
  // Telling Next which dynamic params to pre-render the shell for.
  const ids = ['1', '2', '3', '4', '5', '6'];
  return ids.map((id) => ({ id }));
}

export default async function ProductPage({ params }) {
  'use cache';
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <>
      {/* STATIC SHELL — this is prerendered at build time for each id */}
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

      {/* DYNAMIC HOLES — streamed at request time */}
      <section className="section">
        <h2>Reviews</h2>
        <Suspense fallback={<ReviewsSkeleton />}>
          <Reviews id={id} />
        </Suspense>
      </section>

      <section className="section">
        <h2>Related products</h2>
        <Suspense fallback={<RelatedSkeleton />}>
          <Related id={id} />
        </Suspense>
      </section>
    </>
  );
}

async function Reviews({ id }) {
  const reviews = await getReviews(id);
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
