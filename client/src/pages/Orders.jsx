import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./Orders.css";

const imageUrl = (image) =>
  image?.startsWith("http")
    ? image
    : image
      ? `http://localhost:5000/uploads/${image}`
      : "";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const getOrders = async () => {
    try {
      const { data } = await axiosInstance.get("/order/my-orders");
      setOrders(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { getOrders(); }, []);

  const cancelOrder = async (id) => {
    if (!window.confirm("Cancel this order?")) return;

    try {
      const { data } = await axiosInstance.put(`/order/cancel/${id}`);
      alert(data.message);
      getOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Cancel Order");
    }
  };

  if (loading) return <><Navbar /><div className="orders-page"><h2>Loading Orders...</h2></div></>;

  return (
    <>
      <Navbar />
      <div className="orders-page">
        <h1>My Orders</h1>

        {!orders.length ? (
          <div className="empty-orders">
            <h2>No Orders Found</h2>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-header">
                  <span>Order ID: {order._id}</span>
                  <span>Status: {order.orderStatus}</span>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div className="order-item" key={index}>
                      {item.image && <img src={imageUrl(item.image)} alt={item.name} />}
                      <div>
                        <h3>{item.name}</h3>
                        <p>Price: ₹{item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <strong>Total: ₹{order.totalAmount}</strong>

                  {!["Delivered", "Cancelled"].includes(order.orderStatus) && (
                    <button onClick={() => cancelOrder(order._id)}>
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Orders;
