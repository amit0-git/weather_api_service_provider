import { Router } from "express";
import { register,login,logout } from "../controller/auth_controller.js";

const router = Router();

// signup route
router.post("/signup", register);
router.post("/login", login);
router.post("/logout", logout);






export default router;