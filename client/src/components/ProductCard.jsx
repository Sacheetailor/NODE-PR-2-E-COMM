import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import axiosInstance from "../services/axios.jsx";
import "./ProductCard.css";

const imageUrl = (image) =>
  image?.startsWith("http")
    ? image
    : image
      ? `http://localhost:5000/uploads/${image}`
      : "";

const ProductCard = ({ product }) => {
  const addToCart = async () => {
    if (!localStorage.getItem("token")) {
      alert("Please Login First");
      return;
    }

    try {
      const { data } = await axiosInstance.post("/cart/add", {
        productId: product._id,
        quantity: 1,
      });
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Add Product");
    }
  };

  const addToWishlist = async () => {
    if (!localStorage.getItem("token")) {
      alert("Please Login First");
      return;
    }

    try {
      const { data } = await axiosInstance.post("/wishlist/add", {
        productId: product._id,
      });
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Add Wishlist");
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {product.image && (
          <img src={imageUrl(product.image)} alt={product.name} loading="lazy" />
        )}
        <button className="wishlist-btn" onClick={addToWishlist}>
          <FaHeart />
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.category?.name || "Fashion"}</p>
        <h4>₹{product.price}</h4>

        <div className="btn-group">
          <button
            className="cart-btn"
            onClick={addToCart}
            disabled={Number(product.stock) <= 0}
          >
            <FaShoppingCart />
            {Number(product.stock) <= 0 ? "Out Of Stock" : "Add To Cart"}
          </button>

          <Link className="view-btn" to={`/product/${product._id}`}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
