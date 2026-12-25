// Restores binary assets that were committed as base64 text (public/og.jpg, src/app/favicon.ico).
// Safe to run repeatedly; skips files that already exist.
import { readFile, writeFile, access } from "node:fs/promises";

const assets = [
  ["public/og.jpg.b64", "public/og.jpg"],
  ["src/app/favicon.ico.b64", "src/app/favicon.ico"],
];

for (const [src, dest] of assets) {
  try {
    await access(dest);
    continue;
  } catch {}
  try {
    const b64 = await readFile(src, "utf8");
    await writeFile(dest, Buffer.from(b64, "base64"));
    console.log(`restore-binaries: wrote ${dest}`);
  } catch (error) {
    console.warn(`restore-binaries: could not restore ${dest}: ${error?.message ?? error}`);
  }
}
