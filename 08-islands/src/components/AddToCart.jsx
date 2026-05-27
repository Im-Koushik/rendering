import { useState } from 'react';

// This is the ONLY hydrated component on the entire page. Astro server-renders
// it to static HTML at build time, then ships JUST the JS needed for THIS island
// (plus a tiny runtime). The rest of the page is pure HTML — zero JS.
export default function AddToCart() {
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
