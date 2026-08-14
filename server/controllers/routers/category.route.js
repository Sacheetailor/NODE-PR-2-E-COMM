import express from "express";
import {
  addCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategory);
router.post("/add", upload.single("image"), addCategory);
router.put("/update/:id", upload.single("image"), updateCategory);
router.delete("/delete/:id", deleteCategory);

export default router;
