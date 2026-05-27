import { component$ } from '@builder.io/qwik';
import { QwikCityProvider, RouterOutlet } from '@builder.io/qwik-city';

export default component$(() => {
  return (
    <QwikCityProvider>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/styles.css" />
        <title>Lab Store · Qwik</title>
      </head>
      <body>
        <header class="header">
          <h1><a href="/" style="color:inherit">Lab Store</a></h1>
          <span class="badge">Strategy 10 · Resumability (Qwik)</span>
        </header>
        <RouterOutlet />
      </body>
    </QwikCityProvider>
  );
});
