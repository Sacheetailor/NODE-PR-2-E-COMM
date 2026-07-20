import React, { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {

    const [isLogin, setIsLogin] = useState(false);

    const [user, setUser] = useState({});

    const [authToken, setAuthToken] = useState(
        localStorage.getItem("token") || ""
    );

    const [cart, setCart] = useState([]);

    // Add To Cart
    const addToCart = (product) => {

        const existingProduct = cart.find(
            (item) => item._id === product._id
        );

        if (existingProduct) {

            alert("Product Already Added");

            return;

        }

        setCart([...cart, product]);

        alert("Product Added To Cart");

    };

    // Remove From Cart
    const removeFromCart = (productId) => {

        const updatedCart = cart.filter(
            (item) => item._id !== productId
        );

        setCart(updatedCart);

        alert("Product Removed");

    };

    return (

        <UserContext.Provider
            value={{

                isLogin,
                setIsLogin,

                user,
                setUser,

                token: authToken,
                setToken: setAuthToken,

                cart,
                setCart,

                addToCart,
                removeFromCart

            }}
        >

            {children}

        </UserContext.Provider>

    );

};

export default UserContextProvider;