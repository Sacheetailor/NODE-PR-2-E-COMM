import { useEffect, useState } from "react";
import axiosInstance from "../services/axios.jsx";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import "./Search.css";

const Search = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axiosInstance.get("/product");
        setProducts(data.products || []);
      } catch (error) {
        console.error(error);
      }
    };
    getProducts();
  }, []);

  const term = search.toLowerCase().trim();

  const filteredProducts = products.filter((item) => {
    if (!term) return true;
    return (
      item.name?.toLowerCase().includes(term) ||
      item.category?.name?.toLowerCase().includes(term)
    );
  });

  return (
    <>
      <Navbar />
      <div className="search-page">
        <h1>Search Products</h1>

        <input
          type="text"
          placeholder="Search by Product or Category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h2>No Products Found</h2>
            <p>Try another product name or category.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Search;
