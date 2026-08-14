import express from "express";
import {
  getWishlist,
  addWishlist,
  removeWishlist,
  clearWishlist,
} from "../controllers/wishlist.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getWishlist);
router.post("/add", authMiddleware, addWishlist);
router.delete("/remove/:productId", authMiddleware, removeWishlist);
router.delete("/clear", authMiddleware, clearWishlist);

export default router;
