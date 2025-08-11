import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { fileURLToPath } from "url";
import path from "path";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// server static files

const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

app.use(
  "/uploads/images",
  express.static(path.join(_dirname, "uploads/images"))
);

app.use("/api", noteRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server running on PORT ${PORT}`);
});
