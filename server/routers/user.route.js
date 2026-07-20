import { Router } from "express";

import {
    login,
    profile,
    register
} from "../controllers/user.controller.js";

import {
    verifyToken,
    verifyUser
} from "../middlewares/auth.middleware.js";

const router = Router();

// Create New User
router.post("/signup", register);

// User Login
router.post("/signin", login);

// User Profile
router.get("/details/:id", verifyToken, verifyUser, profile);

export default router;