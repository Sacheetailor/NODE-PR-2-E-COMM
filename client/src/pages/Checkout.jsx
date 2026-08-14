import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [formData, setFormData] = useState({
    address: "", phone: "", paymentMethod: "COD",
  });

  useEffect(() => {
    axiosInstance.get("/cart")
      .then(({ data }) => setCart(data))
      .catch(console.error);
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axiosInstance.post("/order/create", formData);
      alert(data.message);
      navigate("/orders");
    } catch (error) {
      alert(error.response?.data?.message || "Order Failed");
    }
  };

  const items = cart?.items || [];
  const total = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div className="checkout-page">
        <h1>Checkout</h1>

        {items.length === 0 ? (
          <h2>Your Cart Is Empty</h2>
        ) : (
          <div className="checkout-container">
            <form className="checkout-form" onSubmit={placeOrder}>
              <h2>Delivery Details</h2>

              <textarea
                name="address"
                placeholder="Full Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="COD">Cash On Delivery</option>
                <option value="RAZORPAY">Razorpay</option>
              </select>

              <button type="submit">Place Order</button>
            </form>

            <div className="checkout-summary">
              <h2>Order Summary</h2>
              {items.map((item) => (
                <div className="summary-item" key={item.product._id}>
                  <span>{item.product.name} x {item.quantity}</span>
                  <span>₹{item.product.price * item.quantity}</span>
                </div>
              ))}
              <hr />
              <h3>Total: ₹{total}</h3>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Checkout;
