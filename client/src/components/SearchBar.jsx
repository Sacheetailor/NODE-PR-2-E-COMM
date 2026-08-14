import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = ({ products = [], setFilteredProducts }) => {

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {

    const value = e.target.value;

    setSearch(value);

    const result = products.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase()) ||
      item.brand.toLowerCase().includes(value.toLowerCase()) ||
      item.category.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredProducts(result);

  };

  return (

    <div className="search-bar">

      <FaSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={handleSearch}
      />

    </div>

  );

};

export default SearchBar;