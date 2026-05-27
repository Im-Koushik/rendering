import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home.jsx';
import { Product } from './pages/Product.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <h1><Link to="/" style={{ color: 'inherit' }}>Lab Store</Link></h1>
        <span className="badge">Strategy 02 · CSR</span>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
