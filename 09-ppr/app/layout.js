import { Suspense } from 'react';
import './globals.css';
import { CartBadge } from '../components/CartBadge';

export const metadata = { title: 'Lab Store · PPR' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h1><a href="/" style={{ color: 'inherit' }}>Lab Store</a></h1>
          <div>
            <span className="badge">Strategy 09 · PPR</span>
            {/* CartBadge reads cookies — it's the dynamic "hole" in our static shell */}
            <Suspense fallback={<span className="badge" style={{ marginLeft: '0.5rem' }}>Cart: …</span>}>
              <CartBadge />
            </Suspense>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
