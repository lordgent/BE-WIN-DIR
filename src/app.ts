import express from "express";
import foldersRouter from "./routes/folder.routes";
import filesRouter from "./routes/file.routes";
import dotenv from "dotenv";
import path from "path";
dotenv.config();

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

const uploadDir = process.env.UPLOAD_DIR || "uploads";
app.use("/uploads", express.static(path.resolve(uploadDir)));

app.use("/api/folders", foldersRouter);
app.use("/api/files", filesRouter);

app.get("/", (req, res) => res.send("Explorer API is running"));

export default app;
