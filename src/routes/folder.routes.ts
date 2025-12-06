import { Router } from "express";
import {
  getFolderTree,
  getFolderChildren,
  createFolder,
  deleteFolder
} from "../controllers/folder.controller";

const router = Router();

router.get("/tree", getFolderTree);
router.get("/:id/children", getFolderChildren);
router.post("/", createFolder);
router.delete("/:id", deleteFolder);

export default router;
