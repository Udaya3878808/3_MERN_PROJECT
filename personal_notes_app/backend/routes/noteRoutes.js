import express from "express";
import multer from "multer";
import path from "path";
import {
  createNote,
  getNotes,
  deleteNote,
  updateNote,
} from "../controllers/noteController.js";

const router = express.Router();

// multer setup

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/notes", upload.single("image"), createNote);
router.get("/notes", getNotes);
router.delete("/notes/:id", deleteNote);
router.put("/notes/:id", upload.single("image"), updateNote);

export default router;
