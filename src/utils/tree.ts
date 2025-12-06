import { Folder } from "../entities/Folder";

export function buildFolderTree(folders: Folder[]) {
  const map = new Map<number, any>();
  const roots: any[] = [];

  for (const f of folders) {
    map.set(f.id, { id: f.id, name: f.name, parent_id: (f as any).parent ? (f as any).parent.id : null, children: [] });
  }

  for (const f of folders) {
    const node = map.get(f.id);
    const parentId = (f as any).parent ? (f as any).parent.id : null;
    if (parentId && map.has(parentId)) {
      map.get(parentId).children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}
