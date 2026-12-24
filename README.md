# atelier — MERN e-commerce learning project

This project contains your React storefront plus an Express + MongoDB backend. It includes signup/login, MongoDB-backed orders, a customer order-history page and an admin dashboard.

## Project layout

- `frontend/` — Vite + React storefront, authentication, cart, checkout, My Orders and Admin Dashboard.
- `backend/` — Express API, Mongoose models, password hashing, JWT authentication and admin-only routes.

`node_modules`, Git metadata and machine-specific `.env` files are intentionally not included.

## 1. Configure MongoDB

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `MONGO_URI` to your own MongoDB Atlas connection string.
3. Set `JWT_SECRET` to a long, random private value.
4. Save the file. Never upload `.env` to GitHub or share it.

The original uploaded archive contained a MongoDB Atlas connection string. It was not copied into this updated project. Rotate that database user's password in Atlas if the original credentials were real.

If Atlas cannot connect, check **Database Access** credentials and **Network Access** IP allowlist.

## 2. Start the backend

```bash
cd path/to/Ecommerce_Project_Updated/backend
npm install
npm run dev
```

Expected output:

```text
MongoDB Atlas connected successfully.
Backend running at http://localhost:8000
```

## 3. Start the frontend

Open a second Terminal:

```bash
cd path/to/Ecommerce_Project_Updated/frontend
npm install
npm run dev
```

Open the localhost URL printed by Vite (usually `http://localhost:5173`). If Vite uses another port, add that exact origin to `CLIENT_ORIGINS` in `backend/.env` and restart the backend.

## 4. Signup and login

- Register at `/Sign` with name, age (18+), 10-digit mobile number and password.
- Mobile number is the unique account identifier.
- Passwords are hashed with bcrypt before storage.
- Log in at `/Log` using the registered mobile number and password.
- The frontend stores a JWT and safe profile details, never the password.

Authentication endpoints:

- `POST /api/auth/signup`
- `POST /api/auth/login`

## 5. Shopping and My Orders

1. Log in before adding products to the cart.
2. Add products, open Cart and continue to delivery details.
3. Choose a payment option and place the demo order.
4. The order is saved in MongoDB and associated with the logged-in customer. The cart is cleared after a successful order.
5. Open **My Orders** (`/MyOrders`) to see your order history, items, totals, delivery address and current status.

Order endpoints:

- `POST /api/orders` — create an order for the authenticated user.
- `GET /api/orders/my` — return only the signed-in user's orders.

## 6. Admin Dashboard

The admin dashboard (`/AdminDashboard`) provides:

- Order count, customer count, order value and delivered-order count.
- Recent orders and a complete order list.
- Customer list.
- Order status updates: `Placed`, `Processing`, `Shipped`, `Delivered` or `Cancelled`.

### Promote your account to admin

1. Register a normal account on the website and log in once.
2. In MongoDB Atlas, open **Database → Browse Collections → your database → users**.
3. Find your user by mobile number and edit that document.
4. Change `role` to `admin` (or add `role: "admin"` if the field is missing), then save.
5. Log out and log in again. The Admin link should appear in the navigation.

Do not add an admin role field to public signup. Promote only trusted accounts directly in the database. The backend verifies both the JWT and the user's database role on protected admin requests.

Admin endpoints:

- `GET /api/orders/admin/overview`
- `GET /api/orders/admin/all`
- `PATCH /api/orders/admin/:id/status`
- `GET /api/orders/admin/customers`

## Important demo limitations

- The checkout is not a real payment gateway. UPI/card selections do not charge money or verify payment; online payment status remains `Pending`. Cash on Delivery is recorded as `Not applicable`.
- The catalogue is currently hard-coded in React. For this portfolio demo, the backend calculates order totals from submitted cart values. Before accepting real orders, create a server-side Product collection and calculate prices from database records, validate stock, and integrate a payment provider with server-side payment verification.
- This is a learning project, not production-ready. Add rate limiting, phone/email verification, password reset, HTTPS, secure session handling, inventory management and monitoring before deployment.

## Troubleshooting

- `Cannot connect to the server`: make sure the backend is running on port 8000.
- CORS error: add the frontend's exact origin to `CLIENT_ORIGINS`, comma-separated, then restart the backend.
- `This mobile number is already registered`: log in instead, or use a different mobile number.
- `Admin access is required`: promote your account's role to `admin` in Atlas, then log out and back in.
- `Your session is invalid or expired`: log in again to receive a fresh JWT.
- If you previously used localStorage-only login, create/login to an account using this API-based flow.

## Security

Keep MongoDB credentials and JWT secrets private. Never commit `.env` files or share database passwords in screenshots or chat.
