import express from "express";
import {
  login,
  register,
  resetPassword,
  forgotPassword,
  getProfile,
  manualResetPassword,
} from "../controllers/userController.js";

import { authVerifyToken } from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/profile", authVerifyToken, getProfile);
router.post("/change-password", authVerifyToken, manualResetPassword);

export default router;
