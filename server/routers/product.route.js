import { Router } from "express";

import {
    createProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
    updateProduct
} from "../controllers/product.controller.js";

const router = Router();

// Create Product
router.post("/create", createProduct);

// Get All Products
router.get("/all", getAllProducts);

// Get Single Product
router.get("/details/:id", getProductById);

// Update Product
router.patch("/update/:id", updateProduct);

// Delete Product
router.delete("/remove/:id", deleteProduct);

export default router;