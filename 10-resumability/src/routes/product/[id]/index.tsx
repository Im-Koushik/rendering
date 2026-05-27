import { component$ } from '@builder.io/qwik';
import { routeLoader$, Link } from '@builder.io/qwik-city';
import { getProduct, getReviews, getRelated } from '../../../data/db';
import { AddToCart } from '../../../components/AddToCart';

// All three loaders run in parallel on the server.
export const useProduct = routeLoader$(async ({ params, status }) => {
  const p = await getProduct(params.id);
  if (!p) { status(404); return null; }
  return p;
});
export const useReviews = routeLoader$(async ({ params }) => getReviews(params.id));
export const useRelated = routeLoader$(async ({ params }) => getRelated(params.id));

export default component$(() => {
  const product = useProduct();
  const reviews = useReviews();
  const related = useRelated();

  if (!product.value) return <p>Not found</p>;

  return (
    <>
      <section class="detail">
        <div class="hero">
          <img src={product.value.image} width="800" height="600" alt={product.value.name} fetchpriority="high" />
        </div>
        <div>
          <h1>{product.value.name}</h1>
          <div class="rating">★ {product.value.rating} · {product.value.reviewCount.toLocaleString()} reviews</div>
          <div class="price">${product.value.price.toFixed(2)}</div>
          <AddToCart />
          <div class="section"><p class="description">{product.value.description}</p></div>
        </div>
      </section>

      <section class="section">
        <h2>Reviews</h2>
        {reviews.value.length === 0 ? (
          <p style="color: var(--muted)">No reviews yet.</p>
        ) : reviews.value.map((r: any) => (
          <div key={r.id} class="review">
            <div class="review-head">
              <span class="review-author">{r.author}</span>
              <span>★ {r.rating} · {r.date}</span>
            </div>
            <p style="margin-top: 0.25rem">{r.text}</p>
          </div>
        ))}
      </section>

      <section class="section">
        <h2>Related products</h2>
        <div class="grid">
          {related.value.map((p: any) => (
            <Link key={p.id} class="card" href={`/product/${p.id}`}>
              <img src={p.image} width="800" height="600" alt={p.name} loading="lazy" />
              <div class="card-body">
                <div class="card-name">{p.name}</div>
                <div class="card-price">${p.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
});
