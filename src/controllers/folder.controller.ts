import { Request, Response } from "express";
import { AppDataSource } from "../db/data-source";
import { Folder } from "../entities/Folder";
import { buildFolderTree } from "../utils/tree";
import { success, fail } from "../utils/response";

const folderRepo = () => AppDataSource.getRepository(Folder);

export const getFolderTree = async (req: Request, res: Response) => {
  try {
    const folders = await folderRepo().find({
      relations: ["parent"],
      order: { id: "ASC" }
    });

    const tree = buildFolderTree(folders);
    return success(res, "Folder tree fetched successfully", tree);
  } catch (err) {
    console.error(err);
    return fail(res, "Failed to fetch folder tree", err, 500);
  }
};

export const getFolderChildren = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return fail(res, "Invalid folder ID", null, 400);

  try {
    const children = await folderRepo().find({
      where: { parent: { id } },
      order: { id: "ASC" }
    });

    const result = children.map(c => ({ id: c.id, name: c.name }));
    return success(res, "Folder children fetched successfully", result);
  } catch (err) {
    console.error(err);
    return fail(res, "Failed to fetch children", err, 500);
  }
};

export const createFolder = async (req: Request, res: Response) => {
  const { name, parent_id } = req.body;

  if (!name) return fail(res, "Folder name is required", null, 400);

  try {
    const folder = new Folder();
    folder.name = name;
    folder.parent = parent_id
      ? await folderRepo().findOne({ where: { id: parent_id } })
      : null;

    const saved = await folderRepo().save(folder);
    return success(res, "Folder created successfully", saved, 201);
  } catch (err) {
    console.error(err);
    return fail(res, "Failed to create folder", err, 500);
  }
};

export const deleteFolder = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return fail(res, "Invalid folder ID", null, 400);

  try {
    await folderRepo().delete(id);
    return success(res, "Folder deleted successfully");
  } catch (err) {
    console.error(err);
    return fail(res, "Failed to delete folder", err, 500);
  }
};
