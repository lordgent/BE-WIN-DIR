import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { FileEntity } from "./FileEntity";

@Entity({ name: "folders" })
export class Folder {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @ManyToOne(() => Folder, (folder) => folder.children, { nullable: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "parent_id" })
  parent?: Folder | null;

  @OneToMany(() => Folder, (folder) => folder.parent)
  children?: Folder[];

  @OneToMany(() => FileEntity, (file) => file.folder)
  files?: FileEntity[];
}
