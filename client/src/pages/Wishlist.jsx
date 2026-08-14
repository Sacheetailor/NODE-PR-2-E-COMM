import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./Wishlist.css";

const imageUrl = (image) =>
  image?.startsWith("http")
    ? image
    : image
      ? `http://localhost:5000/uploads/${image}`
      : "";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);

  const getWishlist = async () => {
    try {
      const { data } = await axiosInstance.get("/wishlist");
      setWishlist(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { getWishlist(); }, []);

  const removeProduct = async (productId) => {
    try {
      const { data } = await axiosInstance.delete(`/wishlist/remove/${productId}`);
      setWishlist(data.wishlist);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Remove");
    }
  };

  if (loading) return <><Navbar /><div className="wishlist-page"><h2>Loading Wishlist...</h2></div></>;

  const products = wishlist?.products || [];

  return (
    <>
      <Navbar />
      <div className="wishlist-page">
        <h1>My Wishlist</h1>

        {!products.length ? (
          <div className="empty-wishlist">
            <h2>Your Wishlist Is Empty</h2>
            <p>Add your favourite products here.</p>
            <Link to="/products">Continue Shopping</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {products.map((product) => (
              <div className="wishlist-card" key={product._id}>
                {product.image && (
                  <img src={imageUrl(product.image)} alt={product.name} />
                )}
                <div className="wishlist-info">
                  <h3>{product.name}</h3>
                  <p>{product.category?.name || "Fashion"}</p>
                  <h4>₹{product.price}</h4>
                  <Link to={`/product/${product._id}`}>View Product</Link>
                  <button onClick={() => removeProduct(product._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
