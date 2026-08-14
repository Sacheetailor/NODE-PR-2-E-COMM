import mongoose from "mongoose";
import Cart from "../models/Cart.model.js";
import Product from "../models/Product.model.js";

const populatedCart = (id) =>
  Cart.findById(id).populate("items.product");

export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    cart = await populatedCart(cart._id);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const qty = Number(quantity);

    if (!mongoose.isValidObjectId(productId) || qty < 1) {
      return res.status(400).json({ message: "Invalid product or quantity" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product Not Found" });
    }

    if (product.stock < qty) {
      return res.status(400).json({ message: "Not Enough Stock" });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const item = cart.items.find(
      (entry) => entry.product.toString() === productId
    );

    if (item) {
      const newQty = item.quantity + qty;
      if (newQty > product.stock) {
        return res.status(400).json({ message: "Not Enough Stock" });
      }
      item.quantity = newQty;
    } else {
      cart.items.push({ product: productId, quantity: qty });
    }

    await cart.save();
    cart = await populatedCart(cart._id);

    res.json({
      message: "Product Added To Cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCart = async (req, res) => {
  try {
    const quantity = Number(req.body.quantity);

    if (!mongoose.isValidObjectId(req.params.productId) || quantity < 1) {
      return res.status(400).json({ message: "Invalid product or quantity" });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart Not Found" });

    const item = cart.items.find(
      (entry) => entry.product.toString() === req.params.productId
    );

    if (!item) {
      return res.status(404).json({ message: "Product Not In Cart" });
    }

    const product = await Product.findById(req.params.productId);

    if (!product) {
      return res.status(404).json({ message: "Product Not Found" });
    }

    if (quantity > product.stock) {
      return res.status(400).json({ message: "Not Enough Stock" });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      message: "Cart Updated",
      cart: await populatedCart(cart._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart Not Found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await cart.save();

    res.json({
      message: "Product Removed From Cart",
      cart: await populatedCart(cart._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart Not Found" });
    }

    cart.items = [];
    await cart.save();

    res.json({
      message: "Cart Cleared Successfully",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
