# ShipYard

A typed Next.js product catalog built with the App Router.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Catalog routes

- `/` displays the responsive product grid.
- `/products/[id]` displays a product detail page.
- `generateStaticParams` pre-renders all catalog product routes.
- Unknown product IDs render the custom 404 page.
