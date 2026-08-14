import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaShoppingCart,
  FaTags,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo"><h2>AJIO Admin</h2></div>

      <nav>
        <NavLink to="/admin"><FaHome /> Dashboard</NavLink>
        <NavLink to="/admin/products"><FaBoxOpen /> Products</NavLink>
        <NavLink to="/admin/category"><FaTags /> Categories</NavLink>
        <NavLink to="/admin/orders"><FaShoppingCart /> Orders</NavLink>
        <button type="button" onClick={logout}><FaSignOutAlt /> Logout</button>
      </nav>
    </aside>
  );
};

export default Sidebar;
