// Makes smaller copies of the photos listed in src/lib/image-sizes.ts for phones and tablets.
// Run after adding or replacing a photo:  node scripts/make-photo-sizes.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const assets = path.resolve(import.meta.dirname, "../src/assets");
const out = path.join(assets, "sized");
const list = fs.readFileSync(path.resolve(import.meta.dirname, "../src/lib/image-sizes.ts"), "utf-8");
const names = [...list.matchAll(/from "@\/assets\/([\w-]+)\.webp"/g)].map((m) => m[1]);

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out, f));
for (const name of names) {
  const file = path.join(assets, `${name}.webp`);
  const { width } = await sharp(file).metadata();
  for (const w of [480, 800, 1120, 1600]) {
    // Only worth a separate copy when it is clearly smaller than the original.
    if (w > width * 0.85) continue;
    const buf = await sharp(file).resize({ width: w }).webp({ quality: 78, effort: 6 }).toBuffer();
    if (buf.length < fs.statSync(file).size * 0.85) fs.writeFileSync(path.join(out, `${name}-${w}.webp`), buf);
  }
}
console.log(`${names.length} photos, ${fs.readdirSync(out).length} smaller copies`);
