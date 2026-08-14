import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Sidebar from "../components/Sidebar.jsx";
import "./Dashboard.css";

const Dashboard = () => {

  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const getDashboard = async () => {

    try {

      const { data } = await axiosInstance.get("/admin/dashboard");

      setDashboard(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    getDashboard();

  }, []);

  return (

    <div className="dashboard-page">

      <Sidebar />

      <div className="dashboard-content">

        <h1>Admin Dashboard</h1>

        <div className="dashboard-cards">

          <div className="dashboard-card">

            <h3>Total Users</h3>

            <h2>{dashboard.totalUsers}</h2>

          </div>

          <div className="dashboard-card">

            <h3>Total Products</h3>

            <h2>{dashboard.totalProducts}</h2>

          </div>

          <div className="dashboard-card">

            <h3>Total Categories</h3>

            <h2>{dashboard.totalCategories}</h2>

          </div>

          <div className="dashboard-card">

            <h3>Total Orders</h3>

            <h2>{dashboard.totalOrders}</h2>

          </div>

          <div className="dashboard-card revenue">

            <h3>Total Revenue</h3>

            <h2>₹ {dashboard.totalRevenue}</h2>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Dashboard;