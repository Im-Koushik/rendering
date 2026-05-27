'use client';
// The "use client" directive marks the BOUNDARY where client components begin.
// EVERYTHING inside this file (and anything it imports recursively) ships to
// the browser as a JS bundle. Everything OUTSIDE — i.e. the surrounding page —
// stays on the server.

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
