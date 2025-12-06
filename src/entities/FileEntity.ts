import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from "typeorm";
import { Folder } from "./Folder";

@Entity({ name: "files" })
export class FileEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Folder, (folder) => folder.files, { onDelete: "CASCADE" })
  @JoinColumn({ name: "folder_id" })
  folder!: Folder;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "bigint", nullable: true })
  size?: number;

  @CreateDateColumn({ type: "timestamp", name: "created_at", default: () => "CURRENT_TIMESTAMP" })
  created_at?: Date;
}
