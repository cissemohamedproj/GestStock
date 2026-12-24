import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
} from "../controllers/product.controller.js";

const router = Router();

// create Product
router.post("/", authenticateUser, createProduct);

// get Products
router.get("/", authenticateUser, getProducts);

// update Product
router.put("/:id", authenticateUser, updateProduct);

// Get Product
router.get("/:id", authenticateUser, getProduct)

// delete Product
router.delete("/:id", authenticateUser, deleteProduct);

export default router;
