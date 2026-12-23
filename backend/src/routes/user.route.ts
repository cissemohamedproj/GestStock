import { Router } from "express";
import { getProfile } from "../controllers/user.controller.js";
import { authenticateUser } from "../middlewares/auth.midleware.js";

const router = Router();



// get user profile route
router.get("/profile",authenticateUser ,getProfile);



export default  router;