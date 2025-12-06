import { Request, Response } from "express";
import { AppDataSource } from "../db/data-source";
import { FileEntity } from "../entities/FileEntity";
import { Folder } from "../entities/Folder";
import fs from "fs";
import path from "path";
import { success, fail } from "../utils/response";

const fileRepo = () => AppDataSource.getRepository(FileEntity);
const folderRepo = () => AppDataSource.getRepository(Folder);
const uploadDir = process.env.UPLOAD_DIR || "uploads";

export const uploadFile = async (req: Request, res: Response) => {
  const folderId = parseInt(req.params.folderId);

  if (isNaN(folderId)) {
    if (req.file) fs.unlinkSync(req.file.path);
    return fail(res, "Invalid folder ID", null, 400);
  }

  if (!req.file) return fail(res, "File not provided", null, 400);

  try {
    const folder = await folderRepo().findOne({ where: { id: folderId } });

    if (!folder) {
      fs.unlinkSync(req.file.path);
      return fail(res, "Folder not found", null, 404);
    }

    const fileEntity = new FileEntity();
    fileEntity.folder = folder;
    fileEntity.name = req.file.filename;
    fileEntity.size = req.file.size;

    const saved = await fileRepo().save(fileEntity);

    return success(
      res,
      "File uploaded successfully",
      {
        id: saved.id,
        name: saved.name,
        size: saved.size,
        created_at: saved.created_at,
      },
      201
    );
  } catch (err) {
    console.error(err);
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return fail(res, "Upload failed", err, 500);
  }
};

export const listFilesInFolder = async (req: Request, res: Response) => {
  const folderId = parseInt(req.params.folderId);
  if (isNaN(folderId)) return fail(res, "Invalid folder ID", null, 400);

  try {
    const files = await fileRepo().find({
      where: { folder: { id: folderId } },
      order: { id: "ASC" }
    });

    const result = files.map(f => ({
      id: f.id,
      name: f.name,
      size: f.size,
      created_at: f.created_at
    }));

    return success(res, "Files fetched successfully", result);
  } catch (err) {
    console.error(err);
    return fail(res, "Failed to list files", err, 500);
  }
};

export const downloadFile = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return fail(res, "Invalid file ID", null, 400);

  try {
    const file = await fileRepo().findOne({ where: { id } });
    if (!file) return fail(res, "File not found", null, 404);

    const filePath = path.join(uploadDir, file.name);
    if (!fs.existsSync(filePath))
      return fail(res, "File missing on disk", null, 404);

    return res.download(filePath, file.name);
  } catch (err) {
    console.error(err);
    return fail(res, "Download failed", err, 500);
  }
};

export const deleteFile = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return fail(res, "Invalid file ID", null, 400);

  try {
    const file = await fileRepo().findOne({ where: { id } });
    if (!file) return fail(res, "File not found", null, 404);

    const filePath = path.join(uploadDir, file.name);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await fileRepo().delete(id);

    return success(res, "File deleted successfully");
  } catch (err) {
    console.error(err);
    return fail(res, "Delete failed", err, 500);
  }
};
