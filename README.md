# E-Commerce

A full-stack MERN e-commerce platform with a customer storefront, an admin dashboard, and a REST API for authentication, products, cart management, and orders.

## Features

### Storefront

- Product collection browsing, filtering, and search
- Product details with sizes and related products
- Customer registration and login
- Persistent cart and quantity management
- Cash-on-delivery and Stripe checkout
- Order history and order-status tracking

### Admin Dashboard

- Secure admin login
- Add products with up to four images
- View and remove products
- View customer orders
- Update order status

### Backend

- JWT-based customer and admin authentication
- MongoDB/Mongoose data models
- Cloudinary image uploads
- Protected cart and order routes
- Stripe Checkout session creation and verification

## Tech Stack

| Area | Technologies |
| --- | --- |
| Storefront | React 19, Vite, React Router, Tailwind CSS, Axios |
| Admin | React 19, Vite, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express 5, MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Storage | Cloudinary, Multer |
| Payments | Stripe; Razorpay integration is currently unavailable |

## Project Structure

```text
E-Commerce/
├── Frontend/        # Customer-facing React application
├── admin/           # Product and order administration
├── backend/         # Express REST API
│   ├── config/      # MongoDB and Cloudinary configuration
│   ├── controllers/ # Request and business logic
│   ├── middleware/  # Authentication and file uploads
│   ├── models/      # Mongoose schemas
│   └── routes/      # API route definitions
└── README.md
```

## Prerequisites

- Node.js 20.19 or later
- npm
- MongoDB Atlas or a local MongoDB instance
- Cloudinary account
- Stripe account for online checkout

## Environment Configuration

Never commit `.env` or real credentials to Git.

### Backend

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/forever

CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret

SECRET_KEY=your_long_random_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

# Required only when using Stripe checkout
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
```

### Customer Frontend

Create `Frontend/.env`:

```env
# For local backend development, use http://localhost:4000 instead.
VITE_BACKEND_URL=https://e-commerce-9dpc.onrender.com
```

### Admin Panel

Create `admin/.env`:

```env
VITE_BACKEND_URL=https://e-commerce-9dpc.onrender.com
```

Both frontend applications use the deployed API by default when `VITE_BACKEND_URL` is unset. To run against a local backend, set `VITE_BACKEND_URL=http://localhost:4000` in the relevant `.env` file. In Vercel, set `VITE_BACKEND_URL` to `https://e-commerce-9dpc.onrender.com` and redeploy.

## Installation

From the repository root:

```bash
cd backend
npm install

cd ../Frontend
npm install

cd ../admin
npm install
```

## Running Locally

Open three terminals.

Start the API:

```bash
cd backend
npm run dev
```

Start the storefront:

```bash
cd Frontend
npm run dev
```

Start the admin dashboard:

```bash
cd admin
npm run dev
```

| Application | Default URL |
| --- | --- |
| Backend API | http://localhost:4000 |
| Storefront | http://localhost:5173 |
| Admin panel | http://localhost:5174 |

The API health check is available at `http://localhost:4000/`.

## API Overview

| Area | Base route |
| --- | --- |
| Users | `/api/user` |
| Products | `/api/product` |
| Cart | `/api/cart` |
| Orders | `/api/order` |

Main endpoints include:

- `POST /api/user/register`
- `POST /api/user/login`
- `POST /api/user/admin`
- `GET /api/product/list`
- `POST /api/product/add`
- `POST /api/cart/get`
- `POST /api/cart/add`
- `POST /api/order/place`
- `POST /api/order/stripe`
- `POST /api/order/userorders`

Admin-only and customer-only endpoints use JWT middleware.

## Payment Status

- **Cash on Delivery:** supported.
- **Stripe:** supported for checkout and verification.
- **Razorpay:** the route and interface currently exist, but payment processing is not implemented.

## Validation

Run lint and production builds for either frontend:

```bash
cd Frontend
npm run lint
npm run build
```

```bash
cd admin
npm run lint
npm run build
```

## Production Build

Build the frontend applications:

```bash
cd Frontend
npm run build

cd ../admin
npm run build
```

Deploy `Frontend/dist` and `admin/dist` to a static host, and deploy `backend` to a Node.js host. Set all required environment variables in each deployment environment and update `VITE_BACKEND_URL` to the public API URL.
