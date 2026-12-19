export function chunking(text : string): string[] {
  const chunks = text
    .trim()
    .split("\n\n")
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.length > 0);
  return chunks;
}