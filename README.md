# MarketLane Mini E-Commerce PWA

A React + Vite mini e-commerce app with a customer storefront, shopping cart, admin dashboard, and PWA support.

## Features

- Responsive product catalog with image, name, price, and Add to Cart button
- Shopping cart with add, remove, quantity controls, total price, checkout, and receipt
- Cart persistence using `localStorage`
- Online/offline connectivity banner
- Admin product list
- Add product form with name, price, and direct HTTPS image URL
- Admin view, edit, and delete product actions
- Product list persistence using `localStorage`
- Service worker and manifest for PWA installability and offline app-shell loading

## Tech Stack

- React
- Vite
- Vanilla CSS
- `localStorage`
- `vite-plugin-pwa`

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

Use the production preview to test PWA behavior.

## Lint

```bash
npm run lint
```

## Image URLs

Product images must use direct HTTPS image URLs. Page links or search result links will not work because they are not image files.

## PWA Approach

The app includes a configured `public/manifest.json` with app name, theme color, display mode, and icons so the browser can install it as a PWA. `vite-plugin-pwa` generates and registers a service worker during production builds, then precaches the main HTML, CSS, JavaScript, icons, and fallback assets. After the first successful visit, the app shell can load again even when offline, while cart and product data remain available through `localStorage`.
