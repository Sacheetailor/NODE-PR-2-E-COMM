import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";
import { authMiddleware, adminMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
router.get("/admin/all", authMiddleware, adminMiddleware, getAllOrders);
router.put("/admin/update/:id", authMiddleware, adminMiddleware, updateOrderStatus);
router.put("/cancel/:id", authMiddleware, cancelOrder);
router.get("/:id", authMiddleware, getOrder);

export default router;
