import {
  useEffect,
  useState,
} from "react";

import axiosInstance from "../services/axios.jsx";

import Sidebar from "../components/Sidebar.jsx";

import "./Products.css";

const Products = () => {
  const [products, setProducts] =
    useState([]);

  const [categories, setCategories] =
    useState([]);

  const [editId, setEditId] =
    useState(null);

  const [formData, setFormData] =
    useState({
      name: "",
      price: "",
      description: "",
      stock: "",
      category: "",
      image: null,
    });

  const getProducts = async () => {
    try {
      const { data } =
        await axiosInstance.get(
          "/product"
        );

      setProducts(data.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  const getCategories =
    async () => {
      try {
        const { data } =
          await axiosInstance.get(
            "/category"
          );

        setCategories(
          data || []
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  const handleChange = (e) => {
    const {
      name,
      value,
      files,
    } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "image"
          ? files[0]
          : value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data =
        new FormData();

      data.append(
        "name",
        formData.name
      );

      data.append(
        "price",
        formData.price
      );

      data.append(
        "description",
        formData.description
      );

      data.append(
        "stock",
        formData.stock
      );

      data.append(
        "category",
        formData.category
      );

      if (formData.image) {
        data.append(
          "image",
          formData.image
        );
      }

      if (editId) {
        await axiosInstance.put(
          `/product/update/${editId}`,
          data
        );

        alert(
          "Product Updated Successfully"
        );
      } else {
        await axiosInstance.post(
          "/product/create",
          data
        );

        alert(
          "Product Added Successfully"
        );
      }

      resetForm();

      getProducts();
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Product Save Failed"
      );
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      description: "",
      stock: "",
      category: "",
      image: null,
    });

    setEditId(null);
  };

  const editProduct = (
    product
  ) => {
    setEditId(
      product._id
    );

    setFormData({
      name:
        product.name || "",
      price:
        product.price || "",
      description:
        product.description ||
        "",
      stock:
        product.stock || "",
      category:
        product.category?._id ||
        product.category ||
        "",
      image: null,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteProduct =
    async (id) => {
      if (
        !window.confirm(
          "Delete this product?"
        )
      ) {
        return;
      }

      try {
        await axiosInstance.delete(
          `/product/delete/${id}`
        );

        alert(
          "Product Deleted Successfully"
        );

        getProducts();
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Delete Failed"
        );
      }
    };

  return (
    <div className="products-page">
      <Sidebar />

      <div className="products-content">
        <h1>
          Product Management
        </h1>

        <form
          className="product-form"
          onSubmit={submit}
        >
          <input
            name="name"
            placeholder="Product Name"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={
              formData.price
            }
            onChange={
              handleChange
            }
            required
          />

          <input
            name="stock"
            type="number"
            placeholder="Stock"
            value={
              formData.stock
            }
            onChange={
              handleChange
            }
            required
          />

          <select
            name="category"
            value={
              formData.category
            }
            onChange={
              handleChange
            }
            required
          >
            <option value="">
              Select Category
            </option>

            {categories.map(
              (category) => (
                <option
                  key={
                    category._id
                  }
                  value={
                    category._id
                  }
                >
                  {
                    category.name
                  }
                </option>
              )
            )}
          </select>

          <textarea
            name="description"
            placeholder="Product Description"
            value={
              formData.description
            }
            onChange={
              handleChange
            }
            required
          />

          <input
            name="image"
            type="file"
            accept="image/*"
            onChange={
              handleChange
            }
          />

          <button type="submit">
            {editId
              ? "Update Product"
              : "Add Product"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={
                resetForm
              }
            >
              Cancel
            </button>
          )}
        </form>

        <div className="product-table">
          <table>
            <thead>
              <tr>
                <th>
                  Name
                </th>

                <th>
                  Price
                </th>

                <th>
                  Stock
                </th>

                <th>
                  Category
                </th>

                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {products.map(
                (product) => (
                  <tr
                    key={
                      product._id
                    }
                  >
                    <td>
                      {
                        product.name
                      }
                    </td>

                    <td>
                      ₹
                      {
                        product.price
                      }
                    </td>

                    <td>
                      {
                        product.stock
                      }
                    </td>

                    <td>
                      {
                        product
                          .category
                          ?.name ||
                        "-"
                      }
                    </td>

                    <td>
                      <button
                        onClick={() =>
                          editProduct(
                            product
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteProduct(
                            product._id
                          )
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;