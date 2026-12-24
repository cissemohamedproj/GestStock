import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import {
  createSupplying,
  deleteSupplying,
  getSupplying,
  getSupplyings,
  updateSupplying,
} from "../controllers/supplying.controller.js";

const router = Router();

// Create Supplying
router.post("/", authenticateUser, createSupplying);

// Get Supplyings
router.get("/", authenticateUser, getSupplyings);

// Get Supplying
router.get("/:id", authenticateUser, getSupplying);

// Update Supplying
router.put("/:id", authenticateUser, updateSupplying);

// Delete Supplying
router.delete("/:id", authenticateUser, deleteSupplying);

export default router;
