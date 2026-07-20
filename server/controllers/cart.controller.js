import Cart from "../models/cart.model.js";

// Get All Cart Items
export const getCart = async (req, res) => {
    try {

        const cartItems = await Cart.find({})
            .populate({
                path: "product"
            })
            .populate({
                path: "user"
            });

        if (cartItems.length === 0) {
            return res.status(200).json({
                message: "Cart is Empty",
                cart: []
            });
        }

        return res.status(200).json({
            totalItems: cartItems.length,
            cart: cartItems
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Add To Cart
export const addToCart = async (req, res) => {
    try {

        const { product, user, quantity = 1 } = req.body;

        if (!product || !user) {
            return res.status(400).json({
                message: "Product and User are required"
            });
        }

        // Check if product already exists in cart
        const existingCart = await Cart.findOne({
            product,
            user
        });

        if (existingCart) {

            existingCart.quantity += quantity;
            await existingCart.save();

            return res.status(200).json({
                message: "Cart Updated Successfully",
                cart: existingCart
            });

        }

        const newCart = new Cart({
            product,
            user,
            quantity
        });

        await newCart.save();

        return res.status(201).json({
            message: "Product Added To Cart",
            cart: newCart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Delete Cart Item
export const deleteCart = async (req, res) => {
    try {

        const { id } = req.params;

        const cartItem = await Cart.findById(id);

        if (!cartItem) {
            return res.status(404).json({
                message: "Cart Item Not Found"
            });
        }

        await cartItem.deleteOne();

        return res.status(200).json({
            message: "Cart Item Removed Successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};