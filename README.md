# Forever E-Commerce

A full-stack MERN e-commerce application for browsing products, managing a shopping cart, placing orders, and administering products.

## Project Structure

- `Frontend/` - Customer-facing React application
- `admin/` - React admin panel for product and order management
- `backend/` - Express API, MongoDB models, authentication, and Cloudinary integration

## Tech Stack

- React 19 and Vite
- Tailwind CSS
- React Router
- Axios
- Express.js
- MongoDB and Mongoose
- Multer
- Cloudinary
- JSON Web Tokens

## Features

- Customer and admin authentication
- Product catalog, categories, and size selection
- Multiple product image uploads
- Image previews in the admin panel
- Bestseller products
- Shopping cart and order placement
- Product listing and removal from the admin panel

## Environment Variables

Create a `.env` file in `backend/`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key
CLOUDINARY_NAME=your_cloudinary_cloud_name
SECRET_KEY=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Create a `.env` file in `admin/`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Do not commit real credentials or `.env` files to Git.

## Installation

Install dependencies for each application:

```bash
cd backend
npm install

cd ../Frontend
npm install

cd ../admin
npm install
```

## Running the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the customer frontend:

```bash
cd Frontend
npm run dev
```

Start the admin panel:

```bash
cd admin
npm run dev
```

The backend runs on `http://localhost:4000` by default.

## Validation

Run checks for the admin application:

```bash
cd admin
npm run lint
npm run build
```
