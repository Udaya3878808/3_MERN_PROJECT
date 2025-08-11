import express from "express";
import {
  deleteHistory,
  getWeather,
  searchHistory,
} from "../controllers/weatherController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/weather-history", verifyToken, searchHistory);
router.delete("/weather-history/:id", verifyToken, deleteHistory);
router.get("/:city", verifyToken, getWeather);

export default router;
