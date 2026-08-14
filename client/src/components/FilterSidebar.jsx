import { useState } from "react";
import "./FilterSidebar.css";

const FilterSidebar = ({
  categories = [],
  brands = [],
  onFilterChange,
}) => {

  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
  });

  const handleChange = (e) => {

    const updatedFilters = {
      ...filters,
      [e.target.name]: e.target.value,
    };

    setFilters(updatedFilters);

    if (onFilterChange) {
      onFilterChange(updatedFilters);
    }

  };

  const clearFilters = () => {

    const resetFilters = {
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
    };

    setFilters(resetFilters);

    if (onFilterChange) {
      onFilterChange(resetFilters);
    }

  };

  return (

    <aside className="filter-sidebar">

      <h2>Filters</h2>

      <div className="filter-group">

        <label>Category</label>

        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
        >

          <option value="">All Categories</option>

          {

            categories.map((item,index)=>(

              <option
                key={index}
                value={item}
              >

                {item}

              </option>

            ))

          }

        </select>

      </div>

      <div className="filter-group">

        <label>Brand</label>

        <select
          name="brand"
          value={filters.brand}
          onChange={handleChange}
        >

          <option value="">All Brands</option>

          {

            brands.map((item,index)=>(

              <option
                key={index}
                value={item}
              >

                {item}

              </option>

            ))

          }

        </select>

      </div>

      <div className="filter-group">

        <label>Minimum Price</label>

        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="₹ Min"
        />

      </div>

      <div className="filter-group">

        <label>Maximum Price</label>

        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="₹ Max"
        />

      </div>

      <button
        className="clear-filter-btn"
        onClick={clearFilters}
      >

        Clear Filters

      </button>

    </aside>

  );

};

export default FilterSidebar;