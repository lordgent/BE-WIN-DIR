import "reflect-metadata";
import { DataSource } from "typeorm";
import { Folder } from "../entities/Folder";
import { FileEntity } from "../entities/FileEntity";
import dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "db_dir",
  synchronize: true,
  logging: false,
  entities: [Folder, FileEntity],
});
