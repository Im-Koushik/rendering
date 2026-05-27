'use client';
import { useState } from 'react';

export function AddToCart() {
  const [adding, setAdding] = useState(false);
  return (
    <button
      className="btn"
      disabled={adding}
      onClick={() => { setAdding(true); setTimeout(() => setAdding(false), 600); }}
    >
      {adding ? 'Adding…' : 'Add to cart'}
    </button>
  );
}
