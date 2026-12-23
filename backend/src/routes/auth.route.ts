import { Router } from "express";
import { logoutUser, registerUser, userLogin } from "../controllers/auth.controller.js";
import { authenticateUser } from "../middlewares/auth.midleware.js";
const router = Router();



// Register route
router.post("/register", registerUser);

// Login route
router.post("/login",    userLogin);

// Logout route
router.post("/logout", authenticateUser, logoutUser);


export default router;