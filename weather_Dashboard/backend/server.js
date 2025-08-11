// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connect_DB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./router/authRouter.js";
import weartherRouter from "./router/weartherRouter.js";

dotenv.config();



const app = express();

app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  next();
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

connect_DB();


app.use("/api/auth", authRouter);
app.use("/api/weather", weartherRouter);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
