// Strategy 1: MPA — classic server-rendered multi-page app.
// Every navigation = full page request to this server. No client JS framework.

const express = require('express');
const path = require('path');
const fs = require('fs');
const {
  getAllProducts,
  getProduct,
  getReviews,
  getRelated,
} = require('../shared/db.js');

const app = express();
const PORT = 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve the shared stylesheet directly so this strategy ships zero client JS.
app.get('/styles.css', (req, res) => {
  res.type('text/css');
  res.send(fs.readFileSync(path.join(__dirname, '../shared/styles.css'), 'utf8'));
});

// LISTING — /
app.get('/', async (req, res) => {
  const products = await getAllProducts();
  res.render('index', { products });
});

// DETAIL — /product/:id
// Note: we await EVERYTHING (product + reviews + related) before sending a single byte.
// This is the classic MPA tradeoff — slow data fetches push TTFB UP.
// Streaming SSR (strategy 7) will solve this exact pain point.
app.get('/product/:id', async (req, res) => {
  const { id } = req.params;
  const [product, reviews, related] = await Promise.all([
    getProduct(id),
    getReviews(id),
    getRelated(id),
  ]);
  if (!product) return res.status(404).send('Not found');
  res.render('product', { product, reviews, related });
});

app.listen(PORT, () => {
  console.log(`[01-mpa] http://localhost:${PORT}`);
});
