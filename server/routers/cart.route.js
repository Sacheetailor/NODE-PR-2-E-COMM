import { Router } from "express";

import {
    addToCart,
    deleteCart,
    getCart
} from "../controllers/cart.controller.js";

const router = Router();

// Get Cart Items
router.get("/", getCart);

// Add Product To Cart
router.post("/add", addToCart);

// Delete Cart Item
router.delete("/remove/:id", deleteCart);

export default router;