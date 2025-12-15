import express from "express";
import { registerUser ,userlogin, logout } from "../controllers/userController.ts";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/login",userlogin)
router.get("/logout",logout)

export default router;