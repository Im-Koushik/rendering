import './globals.css';

export const metadata = { title: 'Lab Store · RSC' };

// This is a SERVER component (no "use client" directive). It is rendered on
// the server and shipped as serialized RSC payload — no JS for it in the client bundle.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h1><a href="/" style={{ color: 'inherit' }}>Lab Store</a></h1>
          <span className="badge">Strategy 05 · RSC</span>
        </header>
        {children}
      </body>
    </html>
  );
}
