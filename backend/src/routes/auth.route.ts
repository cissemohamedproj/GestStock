import { Router } from "express";
import { registerUser, userLogin } from "../controllers/auth.controller.js";
const router = Router();



// Register route
router.post("/register", registerUser);

// Login route
router.post("/login",    userLogin);


export default router;