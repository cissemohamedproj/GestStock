import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import {
  createOrder,
  getOrder,
  getOrders,
  removeOrder,
  updateOrder,
} from "../controllers/order.controller.js";

const router = Router();

// Create Order
router.post("/", authenticateUser, createOrder);

// Get Orders
router.get("/", authenticateUser, getOrders);

// Update Order
router.put("/:id", authenticateUser, updateOrder);

// Get Order
router.get("/:id", authenticateUser, getOrder);

// Delete Order
router.delete("/:id", authenticateUser, removeOrder);

export default router;
