import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../api.js';

export function Home() {
  const [products, setProducts] = useState(null);

  // Classic CSR data-fetching: AFTER the component mounts, kick off a fetch.
  // The user has already seen the empty shell + a blank/skeleton state by now.
  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  if (!products) {
    return (
      <div className="grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card">
            <div className="skeleton skeleton-block" />
            <div className="card-body">
              <div className="skeleton skeleton-line" style={{ width: '80%' }} />
              <div className="skeleton skeleton-line" style={{ width: '40%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid">
      {products.map((p) => (
        <Link key={p.id} className="card" to={`/product/${p.id}`}>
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
