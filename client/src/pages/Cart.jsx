import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./Cart.css";

const imageUrl = (image) =>
  image?.startsWith("http")
    ? image
    : image
      ? `http://localhost:5000/uploads/${image}`
      : "";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const getCart = async () => {
    try {
      const { data } = await axiosInstance.get("/cart");
      setCart(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { getCart(); }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const { data } = await axiosInstance.put(`/cart/update/${productId}`, { quantity });
      setCart(data.cart);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Update Cart");
    }
  };

  const removeProduct = async (productId) => {
    try {
      const { data } = await axiosInstance.delete(`/cart/remove/${productId}`);
      setCart(data.cart);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Remove Product");
    }
  };

  const clearCart = async () => {
    try {
      const { data } = await axiosInstance.delete("/cart/clear");
      setCart(data.cart);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Clear Cart");
    }
  };

  if (loading) return <><Navbar /><div className="cart-page"><h2>Loading Cart...</h2></div></>;

  const items = cart?.items || [];
  const total = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  if (!items.length) {
    return (
      <>
        <Navbar />
        <div className="cart-page">
          <div className="empty-cart">
            <h1>Your Cart Is Empty</h1>
            <p>Add some products to your cart.</p>
            <Link to="/products">Continue Shopping</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="cart-page">
        <h1>My Cart</h1>

        <div className="cart-container">
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.product?._id}>
                {item.product?.image && (
                  <img
                    src={imageUrl(item.product.image)}
                    alt={item.product.name}
                  />
                )}

                <div className="cart-details">
                  <h3>{item.product?.name}</h3>
                  <p>{item.product?.category?.name || "Fashion"}</p>
                  <h4>₹{item.product?.price}</h4>

                  <div className="quantity-box">
                    <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)}>+</button>
                  </div>

                  <button className="remove-btn" onClick={() => removeProduct(item.product._id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Cart Summary</h2>
            <div><span>Items</span><span>{items.length}</span></div>
            <div><span>Total</span><strong>₹{total}</strong></div>

            <Link className="checkout-btn" to="/checkout">
              Proceed To Checkout
            </Link>

            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
