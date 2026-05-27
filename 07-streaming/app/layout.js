import './globals.css';

export const metadata = { title: 'Lab Store · Streaming SSR' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h1><a href="/" style={{ color: 'inherit' }}>Lab Store</a></h1>
          <span className="badge">Strategy 07 · Streaming SSR</span>
        </header>
        {children}
      </body>
    </html>
  );
}
