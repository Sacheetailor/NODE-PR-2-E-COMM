import { Router } from "express";

import cartRouter from "./cart.route.js";
import categoryRouter from "./category.route.js";
import productRouter from "./product.route.js";
import userRouter from "./user.route.js";

const apiRouter = Router();

// User APIs
apiRouter.use("/users", userRouter);

// Category APIs
apiRouter.use("/categories", categoryRouter);

// Product APIs
apiRouter.use("/products", productRouter);

// Cart APIs
apiRouter.use("/carts", cartRouter);

export default apiRouter;