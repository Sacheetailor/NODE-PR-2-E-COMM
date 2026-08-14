import express from "express";

import {
  dashboard,
  getUsers,
  deleteUser,
} from "../controllers/admin.controller.js";

import auth from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", auth, admin, dashboard);

// Get All Users
router.get("/users", auth, admin, getUsers);

// Delete User
router.delete("/user/:id", auth, admin, deleteUser);

export default router;