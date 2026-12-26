import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import {
  createOrder,
  getOrder,
  getOrders,
} from "../controllers/order.controller.js";

const router = Router();

// Create Order
router.post("/", authenticateUser, createOrder);

// Get Orders
router.get("/", authenticateUser, getOrders);

// Get Order
router.get("/:id", authenticateUser, getOrder);

export default router;
