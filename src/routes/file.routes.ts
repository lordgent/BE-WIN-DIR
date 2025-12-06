import { Router } from "express";
import multer from "multer";
import fs from "fs";
import {
  uploadFile,
  listFilesInFolder,
  downloadFile,
  deleteFile
} from "../controllers/file.controller";

const router = Router();
const uploadDir = process.env.UPLOAD_DIR || "uploads";

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const t = Date.now();
    const safe = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    cb(null, `${t}-${safe}`);
  },
});

const upload = multer({ storage });

router.post("/upload/:folderId", upload.single("file"), uploadFile);
router.get("/folder/:folderId", listFilesInFolder);
router.get("/:id/download", downloadFile);
router.delete("/:id", deleteFile);

export default router;
