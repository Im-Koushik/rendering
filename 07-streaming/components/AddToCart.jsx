'use client';
// Client component — needed for interactivity.
// In streaming SSR, the surrounding page is server-rendered, but this small
// island is shipped + hydrated so the click handler works.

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
