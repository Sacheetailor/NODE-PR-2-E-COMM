# 🛍️ AJIO - MERN E-Commerce Website

A full-stack e-commerce website inspired by **AJIO**, built using the **MERN Stack** — MongoDB, Express.js, React.js and Node.js.

This project provides a complete online shopping experience with product browsing, category-wise shopping, search, authentication, cart, wishlist, checkout, orders and an admin panel.

---

## 🖼️ Project Preview

### 🏠 Home Page

![AJIO Home Page](client/src/assets/hero-banner.webp)

The Home Page includes:

- Hero Banner
- Shop By Category
- Featured Collections
- Latest Products
- Product Cards
- Footer

---

### 👨 Men Collection

![Men Collection](client/src/assets/men-banner.webp)

Men's collection includes:

- Shirts
- T-Shirts
- Jeans
- Trousers
- Footwear
- Accessories

---

### 👩 Women Collection

![Women Collection](client/src/assets/women-banner.webp)

Women's collection includes:

- Dresses
- Tops
- Ethnic Wear
- Jeans
- Footwear
- Bags
- Accessories

---

### 👦 Kids Collection

![Kids Collection](client/src/assets/kids-banner.webp)

Kids collection includes:

- T-Shirts
- Shirts
- Dresses
- Jeans
- Footwear
- Accessories

---

### 💄 Beauty Collection

![Beauty Collection](client/src/assets/offer-1.webp)

Beauty section includes:

- Skincare
- Makeup
- Haircare
- Beauty Products

---

### 🏠 Home & Kitchen

![Home and Kitchen](client/src/assets/offer-2.webp)

Home & Kitchen section includes:

- Home Decor
- Kitchen Products
- Household Products
- Lifestyle Products

---

# 🚀 Features

## 🛒 User Features

- User Registration
- User Login
- User Authentication
- User Profile
- Browse Products
- Product Details
- Search Products
- Category-wise Products
- Men Collection
- Women Collection
- Kids Collection
- Beauty Collection
- Home & Kitchen Collection
- Product Filtering
- Add to Cart
- Update Cart Quantity
- Remove From Cart
- Wishlist
- Checkout
- Place Orders
- View Orders
- Responsive UI

---

## 👨‍💼 Admin Features

- Admin Login
- Admin Dashboard
- Product Management
- Add Product
- View Products
- Update Product
- Delete Product
- Category Management
- Add Category
- Update Category
- Delete Category
- Order Management
- View Orders
- Update Order Status

---

# 🔐 Authentication & Security

- JWT Based Authentication
- Protected Routes
- Admin Protected Routes
- Authentication Middleware
- Admin Authorization
- Role Based Access
- Password Validation
- Secure API Routes

---

# 🛠️ Technologies Used

## Frontend

- React.js
- Vite
- React Router DOM
- Axios
- JavaScript
- HTML5
- CSS3

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Express Validator
- Multer
- Cookie Parser
- CORS

## Database

- MongoDB
- Mongoose

---

# 📂 Project Structure

```text
AJIO-E-COMMERCE
│
├── client
│   │
│   ├── public
│   │
│   └── src
│       │
│       ├── assets
│       │
│       ├── components
│       │   ├── Navbar.jsx
│       │   ├── ProductCard.jsx
│       │   ├── CategoryCard.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── AdminRoute.jsx
│       │
│       ├── pages
│       │   ├── Home.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── ProductDetails.jsx
│       │   ├── Cart.jsx
│       │   ├── Wishlist.jsx
│       │   ├── Checkout.jsx
│       │   ├── Orders.jsx
│       │   ├── Profile.jsx
│       │   ├── Search.jsx
│       │   └── CategoryLanding.jsx
│       │
│       ├── routes
│       │   ├── Dashboard.jsx
│       │   └── Products.jsx
│       │
│       ├── services
│       │   └── axios.jsx
│       │
│       ├── App.jsx
│       └── main.jsx
│
├── server
│   │
│   ├── config
│   │   └── database.js
│   │
│   ├── controllers
│   │   ├── user.controller.js
│   │   ├── product.controller.js
│   │   ├── category.controller.js
│   │   ├── cart.controller.js
│   │   └── order.controller.js
│   │
│   ├── models
│   │   ├── user.model.js
│   │   ├── product.model.js
│   │   ├── category.model.js
│   │   ├── cart.model.js
│   │   └── order.model.js
│   │
│   ├── routes
│   │   ├── user.route.js
│   │   ├── product.route.js
│   │   ├── category.route.js
│   │   ├── cart.route.js
│   │   └── order.route.js
│   │
│   ├── middlewares
│   │   ├── auth.middleware.js
│   │   ├── admin.middleware.js
│   │   └── upload.middleware.js
│   │
│   ├── uploads
│   │   └── product-images
│   │
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── screenshots
│
├── README.md
└── .gitignore