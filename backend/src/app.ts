import express, { Application, Request, Response } from "express";
import cors from "cors";
import bodyParser from "body-parser";

import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import categoryRoutes from "./routes/category.route.js";
import productRoutes from "./routes/product.route.js";
import supplierRoutes from "./routes/supplier.route.js";
import supplyingRoute from "./routes/supplying.route.js";
import orderRoute from "./routes/order.route.js";
// Global Error middleware
import { errorMiddleware } from "./middlewares/error.midleware.js";
import { notFoundMiddleware } from "./middlewares/not-found-midleware.js";

const app: Application = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route de test
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API is running successfully",
  });
});

// Route de santé
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    status: "healthy",
  });
});

// Routes

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/supplyings", supplyingRoute);
app.use("/api/orders", orderRoute);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
