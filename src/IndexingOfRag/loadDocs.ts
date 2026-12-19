import { readFile } from "node:fs/promises";

export async function loadDocs(filePath : string): Promise<string> {
  return await readFile(filePath, "utf8");
}