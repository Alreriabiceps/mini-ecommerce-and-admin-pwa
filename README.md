# MarketLane Mini E-Commerce PWA

MarketLane is a React + Vite prototype with a customer storefront, persistent shopping cart, admin product dashboard, and installable PWA basics.

## Features

- Responsive customer product catalog with seeded product imagery
- Add, remove, increment, decrement, and clear cart actions
- Cart and admin-added products persisted with `localStorage`
- Admin product form with HTTPS image URL validation and a Promise-based simulated save request
- Native online/offline banner using browser connectivity events
- `manifest.json` and generated service worker for installability and offline app-shell loading

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production Preview

```bash
npm run build
npm run preview
```

Use the production preview to test the PWA behavior, because service workers are generated for the built app.

## PWA Approach

The app includes a configured `public/manifest.json` with install icons, standalone display mode, theme color, and app metadata. `vite-plugin-pwa` generates the service worker during production builds and precaches the app shell plus local product/icon assets, so the core HTML, CSS, JavaScript, and saved cart can load again after the first successful visit even when the device is offline.
