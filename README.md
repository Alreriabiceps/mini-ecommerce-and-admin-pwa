# MarketLane Mini E-Commerce PWA

MarketLane is a React + Vite mini e-commerce prototype with a customer storefront, persistent shopping cart, admin product dashboard, and installable Progressive Web App support. It was built for a frontend technical assessment focused on interactive UI, local state management, simulated API behavior, and offline-ready app-shell loading.

## Features

- Responsive product catalog with real online product images, names, PHP prices, and Add to Cart actions
- Shopping cart with add, decrement, remove, clear, real-time total, checkout flow, and fake receipt
- Cart and product list persistence through `localStorage`
- Native online/offline banner powered by browser connectivity events
- Admin dashboard with product list, add form, view modal, edit flow, and delete confirmation
- Direct HTTPS image URL validation for admin-created or edited products
- Promise-based API simulation for saving, updating, and deleting products
- PWA manifest, install icons, service worker registration, and production app-shell precaching

## Tech Stack

- React
- Vite
- Vanilla CSS
- React hooks for state and effects
- `localStorage` for persistence
- `vite-plugin-pwa` for service worker generation
- `lucide-react` for interface icons

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
```

Runs the app in development mode.

```bash
npm run build
```

Creates a production build in the `dist` folder and generates the service worker.

```bash
npm run preview
```

Serves the production build locally. Use this command after `npm run build` when testing installability and offline behavior.

```bash
npm run lint
```

Runs ESLint across the project.

## Image URL Notes

Seeded products use direct `https://images.unsplash.com/...` image URLs. When adding or editing a product in the admin dashboard, use a direct HTTPS image URL that loads an actual image file; webpage links such as search results or Perplexity pages will be rejected because they are not image assets.

## PWA Approach

The app includes a configured `public/manifest.json` with install icons, standalone display mode, theme color, and app metadata. `vite-plugin-pwa` generates the service worker during production builds and precaches the app shell plus local icon and fallback assets, allowing the core HTML, CSS, JavaScript, and previously saved local data to load after the first successful visit even when offline. The app also registers the service worker on startup and shows a native connectivity banner when the browser reports that the device is offline.

## Notes

The app stores cart contents and product list changes in the browser, so user-added products and cart items survive page refreshes. The checkout flow is intentionally simulated and produces a local fake receipt without processing real payments.
