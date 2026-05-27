import { component$, useSignal, $ } from '@builder.io/qwik';

/**
 * The Qwik resumability magic happens at the `onClick$` boundary below.
 *
 * 1. The component RENDERS on the server. The HTML is sent to the browser
 *    with the click handler's identity SERIALIZED into a data-* attribute.
 *
 * 2. NO JS for this component runs on the client initially. Qwik ships a
 *    tiny (~1KB) loader instead of "hydrating" everything.
 *
 * 3. The user clicks. ONLY THEN does the browser fetch the click handler's
 *    JS chunk. The handler runs and updates the signal.
 *
 * This is "resumability" — the server pauses execution mid-app, the client
 * literally picks up where the server left off. There is no re-running React-
 * style hydration. INP stays excellent even on huge apps.
 */
export const AddToCart = component$(() => {
  const adding = useSignal(false);

  const onClick = $(() => {
    adding.value = true;
    setTimeout(() => (adding.value = false), 600);
  });

  return (
    <button class="btn" disabled={adding.value} onClick$={onClick}>
      {adding.value ? 'Adding…' : 'Add to cart'}
    </button>
  );
});
