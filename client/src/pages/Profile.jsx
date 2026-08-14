import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./Profile.css";

const Profile = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "",
  });

  useEffect(() => {
    const getProfile = async () => {
      try {
        const { data } = await axiosInstance.get("/user/profile");
        const user = data.user || data;
        setFormData({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
        });
      } catch (error) {
        console.error(error);
      }
    };
    getProfile();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axiosInstance.put("/user/profile", {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
      });

      localStorage.setItem("user", JSON.stringify(data.user));
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Profile Update Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <>
      <Navbar />
      <div className="profile-page">
        <form className="profile-form" onSubmit={updateProfile}>
          <h1>My Profile</h1>

          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="email" value={formData.email} disabled />
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
          <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} />

          <button type="submit">Update Profile</button>
          <button type="button" className="logout-btn" onClick={logout}>Logout</button>
        </form>
      </div>
    </>
  );
};

export default Profile;
