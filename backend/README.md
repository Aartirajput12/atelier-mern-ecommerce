# Atelier backend

Express + MongoDB API for customer authentication, MongoDB-backed orders and admin management.

1. Copy `.env.example` to `.env` and configure `MONGO_URI` and `JWT_SECRET`.
2. Run `npm install`.
3. Run `npm run dev`.

The server runs on port 8000 by default. Admin accounts are promoted directly in MongoDB by changing a trusted user's `role` field to `admin`; public signup always creates customer accounts.
