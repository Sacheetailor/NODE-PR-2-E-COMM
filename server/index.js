import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./configs/db.js";
import userRouter from "./routers/user.route.js";
import productRouter from "./routers/product.route.js";
import categoryRouter from "./routers/category.route.js";
import cartRouter from "./routers/cart.route.js";
import wishlistRouter from "./routers/wishlist.route.js";
import orderRouter from "./routers/order.route.js";
import adminRouter from "./routers/admin.route.js";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({ success: true, message: "AJIO API Running Successfully" });
});

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/category", categoryRouter);
app.use("/api/cart", cartRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/order", orderRouter);
app.use("/api/admin", adminRouter);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Server Startup Error:", error.message);
  process.exit(1);
});
