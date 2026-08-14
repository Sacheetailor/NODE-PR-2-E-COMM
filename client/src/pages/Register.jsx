import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../services/axios.jsx";

import "./Register.css";

const Register = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    password: "",

    phone: "",

    address: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleRegister = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const { data } = await axiosInstance.post(

        "/user/register",

        formData

      );

      alert(data.message);

      navigate("/login");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Registration Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="register-page">

      <form

        className="register-form"

        onSubmit={handleRegister}

      >

        <h1>

          Create Account

        </h1>

        <input

          type="text"

          name="name"

          placeholder="Full Name"

          value={formData.name}

          onChange={handleChange}

          required

        />

        <input

          type="email"

          name="email"

          placeholder="Email"

          value={formData.email}

          onChange={handleChange}

          required

        />

        <input

          type="password"

          name="password"

          placeholder="Password"

          value={formData.password}

          onChange={handleChange}

          required

        />

        <input

          type="text"

          name="phone"

          placeholder="Phone Number"

          value={formData.phone}

          onChange={handleChange}

        />

        <textarea

          name="address"

          placeholder="Address"

          rows="4"

          value={formData.address}

          onChange={handleChange}

        ></textarea>
                <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>

        <p>
          Already have an account?

          <Link to="/login">
            Login
          </Link>
        </p>

      </form>

    </div>

  );

};

export default Register;