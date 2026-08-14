import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axiosInstance.get("/product");
        setProducts(data.products || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(
          (item) =>
            item.category?.name?.toLowerCase() === category.toLowerCase()
        );

  return (
    <>
      <Navbar />

      <section className="hero-section">
        <div className="hero-content">
          <h1>Fashion Changes,<br />Style Remains.</h1>
          <p>Discover Men's, Women's, Kids, Beauty & Home Collections</p>
          <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
            Shop Now
          </button>
        </div>
      </section>

      <section className="category-section">
        {["All", "Men", "Women", "Kids", "Beauty", "Home"].map((item) => (
          <button key={item} onClick={() => setCategory(item)}>
            {item === "Home" ? "Home & Kitchen" : item}
          </button>
        ))}
      </section>

      <section className="products-section" id="products">
        <h2>Latest Products</h2>

        {loading ? (
          <h2 className="loading">Loading Products...</h2>
        ) : filteredProducts.length === 0 ? (
          <h2 className="loading">No Products Found</h2>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div>
            <h3>AJIO Clone</h3>
            <p>Premium Fashion Store For Men, Women, Kids, Beauty & Home.</p>
          </div>
          <div>
            <h4>Categories</h4>
            <ul><li>Men</li><li>Women</li><li>Kids</li><li>Beauty</li><li>Home & Kitchen</li></ul>
          </div>
          <div>
            <h4>Customer Care</h4>
            <ul><li>Help Center</li><li>Returns</li><li>Shipping</li><li>Contact Us</li></ul>
          </div>
        </div>
        <div className="copyright">© 2026 AJIO Clone | All Rights Reserved</div>
      </footer>
    </>
  );
};

export default Home;
