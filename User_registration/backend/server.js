import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connect_mongo from "./config/db.js";
import userRouter from "./router/userRouter.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connect_mongo();

app.use("/api/auth", userRouter);

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log(`server is running ${PORT}`);
});
