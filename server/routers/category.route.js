import { Router } from "express";

import {
    createCategory,
    deleteCategory,
    getAllCategory,
    updateCategory
} from "../controllers/category.controller.js";

import {
    verifyToken,
    adminAuth
} from "../middlewares/auth.middleware.js";

const router = Router();

// Get All Categories
router.get("/all", getAllCategory);

// Create Category (Admin Only)
router.post("/create", verifyToken, adminAuth, createCategory);

// Update Category (Admin Only)
router.patch("/update/:id", verifyToken, adminAuth, updateCategory);

// Delete Category (Admin Only)
router.delete("/delete/:id", verifyToken, adminAuth, deleteCategory);

export default router;