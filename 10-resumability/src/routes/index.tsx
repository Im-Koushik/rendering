import { component$ } from '@builder.io/qwik';
import { routeLoader$, Link } from '@builder.io/qwik-city';
import { getAllProducts } from '../data/db';

// routeLoader$ runs on the SERVER only. Its returned value is serialized into
// the HTML and made available to the component via the useX() hook.
export const useProducts = routeLoader$(async () => {
  return await getAllProducts();
});

export default component$(() => {
  const products = useProducts();
  return (
    <div class="grid">
      {products.value.map((p) => (
        <Link key={p.id} class="card" href={`/product/${p.id}`}>
          <img src={p.image} width="800" height="600" alt={p.name} loading="lazy" />
          <div class="card-body">
            <div class="card-name">{p.name}</div>
            <div class="card-price">${p.price.toFixed(2)}</div>
          </div>
        </Link>
      ))}
    </div>
  );
});
