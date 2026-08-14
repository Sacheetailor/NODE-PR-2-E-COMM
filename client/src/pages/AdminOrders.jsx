import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Sidebar from "../components/Sidebar";
import "./AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const getOrders = async () => {
    try {
      const { data } = await axiosInstance.get("/order/admin/all");
      setOrders(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { getOrders(); }, []);

  const updateStatus = async (id, orderStatus) => {
    try {
      await axiosInstance.put(`/order/admin/update/${id}`, { orderStatus });
      getOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div className="admin-orders-page">
      <Sidebar />
      <div className="admin-orders-content">
        <h1>Orders</h1>

        {!orders.length ? (
          <p>No Orders Found</p>
        ) : (
          <div className="admin-order-list">
            {orders.map((order) => (
              <div className="admin-order-card" key={order._id}>
                <h3>Order: {order._id}</h3>
                <p>Customer: {order.user?.name || "-"}</p>
                <p>Email: {order.user?.email || "-"}</p>
                <p>Phone: {order.phone}</p>
                <p>Total: ₹{order.totalAmount}</p>

                <select
                  value={order.orderStatus}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
