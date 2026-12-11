// Creates a WebP copy (quality 85) next to each photo in src/assets.
// - Keeps the original pixel size; only images wider than 1920 px are
//   resized down to 1920 px wide (never enlarged).
// - Skips the logo and any small badge/icon under 200 KB.
// - Keeps each photo's colour profile (e.g. Display P3).
// - Never deletes or changes the original files.
// Usage: node scripts/optimize-images.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "src", "assets");

const MAX_WIDTH = 1920;
const QUALITY = 85;
const SKIP = new Set(["brentwood-logo.png"]);
const SMALL_ICON_BYTES = 200 * 1024;
const ICON_NAME = /(badge|icon|logo)/i;

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

const files = fs
  .readdirSync(assetsDir)
  .filter((name) => /\.(jpe?g|png)$/i.test(name))
  .sort();

let totalBefore = 0;
let totalAfter = 0;

for (const name of files) {
  const input = path.join(assetsDir, name);
  const before = fs.statSync(input).size;

  if (SKIP.has(name) || (ICON_NAME.test(name) && before < SMALL_ICON_BYTES)) {
    console.log(`skip  ${name} (${kb(before)})`);
    continue;
  }

  const output = path.join(assetsDir, name.replace(/\.(jpe?g|png)$/i, ".webp"));
  const meta = await sharp(input).metadata();

  let pipeline = sharp(input).rotate(); // respect EXIF orientation
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }
  // Keep the original colour profile (several photos are Display P3) so
  // colours look exactly the same as the original in the browser.
  const info = await pipeline.keepIccProfile().webp({ quality: QUALITY }).toFile(output);

  totalBefore += before;
  totalAfter += info.size;
  console.log(
    `${name.padEnd(34)} ${kb(before).padStart(8)} -> ${kb(info.size).padStart(8)}  (${info.width}x${info.height})`,
  );
}

console.log(`\nTotal: ${kb(totalBefore)} -> ${kb(totalAfter)}`);
