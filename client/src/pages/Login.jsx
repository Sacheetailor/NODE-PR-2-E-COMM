import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import axiosInstance from "../services/axios.jsx";

import "./Login.css";

const Login = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({

    email: "",

    password: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const { data } = await axiosInstance.post(

        "/user/login",

        formData

      );

      localStorage.setItem(

        "token",

        data.token

      );

      localStorage.setItem(

        "user",

        JSON.stringify(data.user)

      );

      alert(

        data.message

      );

      navigate("/");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Login Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="login-page">

      <form

        className="login-form"

        onSubmit={handleLogin}

      >

        <h1>

          Login

        </h1>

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
                <button

          type="submit"

          disabled={loading}

        >

          {

            loading

              ? "Logging In..."

              : "Login"

          }

        </button>

        <p>

          Don't have an account?

          <Link to="/register">

            Register

          </Link>

        </p>

      </form>

    </div>

  );

};

export default Login;