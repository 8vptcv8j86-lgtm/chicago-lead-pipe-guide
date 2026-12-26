// Restores binary assets committed as base64 text (public/og.jpg, src/app/favicon.ico).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  ["assets/og.jpg.b64", "public/og.jpg"],
  ["assets/favicon.ico.b64", "src/app/favicon.ico"],
];

for (const [src, dest] of assets) {
  try {
    const b64 = (await readFile(src, "utf8")).trim();
    const expected = Buffer.from(b64, "base64");
    let current = null;
    try {
      current = await readFile(dest);
    } catch {}
    if (current && current.equals(expected)) continue;
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, expected);
    console.log(`restore-binaries: wrote ${dest} (${expected.length} bytes)`);
  } catch (error) {
    console.error(`restore-binaries: failed to restore ${dest}: ${error?.message ?? error}`);
    process.exit(1);
  }
}
