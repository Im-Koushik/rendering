import '../styles/global.css';

export default function App({ Component, pageProps }) {
  return (
    <>
      <header className="header">
        <h1><a href="/" style={{ color: 'inherit' }}>Lab Store</a></h1>
        <span className="badge">Strategy 03 · SSR (Pages Router)</span>
      </header>
      <Component {...pageProps} />
    </>
  );
}
