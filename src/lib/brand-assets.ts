import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function readBrandLogo(): Promise<ArrayBuffer> {
  const image = await readFile(
    join(process.cwd(), "public", "brand", "logo", "logo.jpeg.png"),
  );

  return Uint8Array.from(image).buffer;
}
