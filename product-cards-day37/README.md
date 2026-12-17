# Day 37 – Product Cards with React and TypeScript

A product catalog that displays a laptop, a desktop, and headphones. Each card shows the product image, title, brand, and price in rupees.

## What I practiced

- Defining a `Product` interface with an optional `brand` field.
- Passing a typed array of products from `App` to `ProductCard`.
- Rendering cards with `.map()` and using product IDs as React keys.
- Showing fallback text when a product has no brand.
- Passing an `onAddToCart` callback that logs the selected product to the browser console.

## Run locally

From the repository root:

```bash
cd product-cards-day37
npm install
npm run dev
```