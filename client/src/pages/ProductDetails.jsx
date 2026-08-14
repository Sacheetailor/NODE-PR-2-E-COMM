import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaShoppingCart, FaBolt } from "react-icons/fa";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import "./ProductDetails.css";

const imageUrl = (image) =>
  image?.startsWith("http")
    ? image
    : image
      ? `http://localhost:5000/uploads/${image}`
      : "";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axiosInstance.get(`/product/${id}`);
        setProduct(data.product);
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  const addToCart = async () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    try {
      const { data } = await axiosInstance.post("/cart/add", {
        productId: product._id,
        quantity,
      });
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Unable To Add To Cart");
    }
  };

  const buyNow = async () => {
    await addToCart();
    if (localStorage.getItem("token")) navigate("/cart");
  };

  if (loading) return <><Navbar /><h2 className="loading">Loading Product...</h2></>;
  if (!product) return <><Navbar /><h2 className="loading">Product Not Found</h2></>;

  return (
    <>
      <Navbar />
      <div className="product-details">
        <div className="left-side">
          {product.image && <img src={imageUrl(product.image)} alt={product.name} />}
        </div>

        <div className="right-side">
          <h2>{product.name}</h2>
          <h4>{product.category?.name || "Fashion"}</h4>

          <div className="rating">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            <span>(4.8)</span>
          </div>

          <div className="price-box">
            <span className="price">₹{product.price}</span>
          </div>

          <div className="stock">
            <strong>Status : </strong>
            {product.stock > 0 ? (
              <span className="in-stock">In Stock ({product.stock})</span>
            ) : (
              <span className="out-stock">Out Of Stock</span>
            )}
          </div>

          <div className="quantity-box">
            <strong>Quantity :</strong>
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}>+</button>
          </div>

          <div className="details-buttons">
            <button className="cart-btn" onClick={addToCart} disabled={product.stock <= 0}>
              <FaShoppingCart /> Add To Cart
            </button>
            <button className="buy-btn" onClick={buyNow} disabled={product.stock <= 0}>
              <FaBolt /> Buy Now
            </button>
          </div>

          <div className="description">
            <h3>Product Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-info">
            <h3>Product Information</h3>
            <table>
              <tbody>
                <tr><td>Category</td><td>{product.category?.name || "-"}</td></tr>
                <tr><td>Price</td><td>₹{product.price}</td></tr>
                <tr><td>Available Stock</td><td>{product.stock}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
