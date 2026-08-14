import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Category from "./pages/Category";
import AdminOrders from "./pages/AdminOrders";

import Products from "./routes/Products";
import Dashboard from "./routes/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/search" element={<Search />} />
    <Route path="/product/:id" element={<ProductDetails />} />

    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
    <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
    <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
    <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

    <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
    <Route path="/admin/products" element={<AdminRoute><Products /></AdminRoute>} />
    <Route path="/admin/category" element={<AdminRoute><Category /></AdminRoute>} />
    <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />

    <Route path="*" element={<Home />} />
  </Routes>
);

export default App;
