import { Router } from "express";
import { authenticateUser } from "../middlewares/auth.midleware.js";
import { createSupplier, deleteSupplier, getSupplier, getSuppliers, updateSupplier } from "../controllers/supplier.controller.js";

const router = Router();



// Create Supplier
router.post("/", authenticateUser,createSupplier)


// Get Suppliers
router.get("/",authenticateUser,getSuppliers)

// Get Supplier
router.get("/:id",authenticateUser,getSupplier)


// Update Supplier
router.put("/:id",authenticateUser,updateSupplier)


// Delete Supplier
router.delete("/:id",authenticateUser,deleteSupplier)

export default router;