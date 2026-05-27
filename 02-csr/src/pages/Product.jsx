import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct, getReviews, getRelated } from '../api.js';

export function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [related, setRelated] = useState(null);
  const [adding, setAdding] = useState(false);

  // In CSR, each piece of data is fetched independently from the client.
  // The component can render incrementally as each promise resolves —
  // which actually mimics streaming SSR in spirit, but the cost is paid in
  // bundle size, hydration, and the empty-first-paint problem.
  useEffect(() => {
    setProduct(null); setReviews(null); setRelated(null);
    getProduct(id).then(setProduct);
    getReviews(id).then(setReviews);
    getRelated(id).then(setRelated);
  }, [id]);

  if (!product) {
    return (
      <section className="detail">
        <div className="hero"><div className="skeleton" style={{ aspectRatio: '4 / 3' }} /></div>
        <div>
          <div className="skeleton skeleton-line" style={{ width: '70%', height: '2rem' }} />
          <div className="skeleton skeleton-line" style={{ width: '30%', height: '2rem' }} />
        </div>
      </section>
    );
  }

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
          <button
            className="btn"
            disabled={adding}
            onClick={() => { setAdding(true); setTimeout(() => setAdding(false), 600); }}
          >
            {adding ? 'Adding…' : 'Add to cart'}
          </button>
          <div className="section">
            <p className="description">{product.description}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Reviews</h2>
        {reviews === null ? (
          <>
            <div className="skeleton skeleton-line" style={{ width: '90%' }} />
            <div className="skeleton skeleton-line" style={{ width: '70%' }} />
            <div className="skeleton skeleton-line" style={{ width: '80%' }} />
          </>
        ) : reviews.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="review">
              <div className="review-head">
                <span className="review-author">{r.author}</span>
                <span>★ {r.rating} · {r.date}</span>
              </div>
              <p style={{ marginTop: '0.25rem' }}>{r.text}</p>
            </div>
          ))
        )}
      </section>

      <section className="section">
        <h2>Related products</h2>
        {related === null ? (
          <div className="grid">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card">
                <div className="skeleton skeleton-block" />
                <div className="card-body">
                  <div className="skeleton skeleton-line" style={{ width: '80%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid">
            {related.map((p) => (
              <Link key={p.id} className="card" to={`/product/${p.id}`}>
                <img src={p.image} width="800" height="600" alt={p.name} loading="lazy" />
                <div className="card-body">
                  <div className="card-name">{p.name}</div>
                  <div className="card-price">${p.price.toFixed(2)}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
