# ShopKart — E-commerce Product Catalog (Phase 1: Frontend MVP)

A Flipkart-inspired e-commerce frontend built with React + Context API +
Tailwind CSS, running on mock data. This is the Day-1 deliverable — a fully
clickable demo ready to show your mentor, before the backend is connected.

## What's included

- **Home** — product grid, category filter, search bar
- **Product Detail** — full product view with add-to-cart
- **Cart** — quantity controls, subtotal, mock checkout
- **Login** — simplified role picker (User / Admin) — no real auth yet
- **Admin Panel** — add/edit/delete products (protected route, admin-only)
- Global state via **CartContext** (useReducer) and **AuthContext**

## How to run

```bash
cd client
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## How to demo it to your mentor

1. Browse the Home page, use the category filter and search bar.
2. Click a product → view detail page → Add to Cart.
3. Go to Cart, change quantities, remove an item, "Place Order".
4. Click Login → "Continue as User" (no admin panel access — shows RBAC).
5. Logout, Login again → "Continue as Admin" → go to Admin Panel →
   add a new product, edit one, delete one → see it reflected instantly.

## What's mocked right now (by design, for Day 1)

- Product data comes from `client/src/data/mockProducts.js`, not MongoDB yet.
- Login just sets a role in Context + localStorage — no password, no JWT.
- "Place Order" shows an alert and clears the cart — no real payment.

## Next steps (Phase 2 — backend, later today)

1. Build Express + MongoDB models/routes (`Product`, `User`).
2. Seed MongoDB Atlas with the same data shape as `mockProducts.js`.
3. In `Home.jsx`, replace the `mockProducts` import with an axios call
   to `GET /api/products` (marked with a `TODO` comment in the file).
4. In `AdminPanel.jsx`, replace the in-memory `setProducts` calls with
   `POST` / `PUT` / `DELETE` requests to the Express API.
5. Replace `AuthContext.login()` with a real `POST /api/auth/login`
   call that checks a hashed password and returns a JWT + role.

## Tech stack

React.js (Context API), React Router, Tailwind CSS, Vite — 
backend (Node.js, Express.js, MongoDB) to be added in Phase 2.
