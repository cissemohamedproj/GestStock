import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategory,
  updateCategory,
} from "../controllers/category.controller.js";

const router = Router();

// New Category
router.post("/", authenticateUser, createCategory);

// Update Category
router.put("/:id", authenticateUser, updateCategory);

// Get Categories
router.get("/", authenticateUser, getCategories);

// Get Category
router.get("/:id", authenticateUser, getCategory);

// Delete Category
router.delete("/:id", authenticateUser, deleteCategory)

export default router;
