import express from "express";
import {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  searchProduct,
  filterProduct,
} from "../controllers/product.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/search", searchProduct);
router.get("/filter/:category", filterProduct);
router.get("/:id", getSingleProduct);

router.post("/create", authMiddleware, adminMiddleware, upload.single("image"), createProduct);
router.put("/update/:id", authMiddleware, adminMiddleware, upload.single("image"), updateProduct);
router.delete("/delete/:id", authMiddleware, adminMiddleware, deleteProduct);

export default router;
