import { Router } from "express";
import { getProfile } from "../controllers/user.controller.js";

const router = Router();



// get user profile route
router.get("/profile", getProfile);