import {
  useEffect,
  useState,
} from "react";

import axiosInstance from "../services/axios.jsx";

import Sidebar from "../components/Sidebar.jsx";

import "./Category.css";

const Category = () => {
  const [categories, setCategories] =
    useState([]);

  const [name, setName] =
    useState("");

  const [image, setImage] =
    useState(null);

  const [editId, setEditId] =
    useState(null);

  const getCategories = async () => {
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
    getCategories();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      const formData =
        new FormData();

      formData.append(
        "name",
        name
      );

      if (image) {
        formData.append(
          "image",
          image
        );
      }

      if (editId) {
        await axiosInstance.put(
          `/category/update/${editId}`,
          formData
        );

        alert(
          "Category Updated Successfully"
        );
      } else {
        await axiosInstance.post(
          "/category/add",
          formData
        );

        alert(
          "Category Added Successfully"
        );
      }

      setName("");
      setImage(null);
      setEditId(null);

      getCategories();
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Category Save Failed"
      );
    }
  };

  const editCategory = (
    category
  ) => {
    setEditId(
      category._id
    );

    setName(
      category.name
    );

    setImage(null);
  };

  const deleteCategory =
    async (id) => {
      if (
        !window.confirm(
          "Delete Category?"
        )
      ) {
        return;
      }

      try {
        await axiosInstance.delete(
          `/category/delete/${id}`
        );

        alert(
          "Category Deleted Successfully"
        );

        getCategories();
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Delete Failed"
        );
      }
    };

  return (
    <div className="category-page">
      <Sidebar />

      <div className="category-content">
        <h1>
          Category Management
        </h1>

        <form
          className="category-form"
          onSubmit={submit}
        >
          <input
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(
                e.target.files[0]
              )
            }
          />

          <button type="submit">
            {editId
              ? "Update Category"
              : "Add Category"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName("");
                setImage(null);
              }}
            >
              Cancel
            </button>
          )}
        </form>

        <table>
          <thead>
            <tr>
              <th>
                Name
              </th>

              <th>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {categories.map(
              (category) => (
                <tr
                  key={
                    category._id
                  }
                >
                  <td>
                    {
                      category.name
                    }
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        editCategory(
                          category
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteCategory(
                          category._id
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
  );
};

export default Category;