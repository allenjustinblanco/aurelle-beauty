/**
 * Crop and encode the two still-life photographs.
 * Does not upscale. Writes JPEG, WebP, and AVIF at the full width and one smaller width.
 */
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const heroSrc = "/home/ubuntu/.cursor/projects/agent/uploads/hero_gen_83b1.jpg";
const bannerSrc = "/home/ubuntu/.cursor/projects/agent/uploads/services_banner_gen_c275.jpg";

async function writeSet(buffer, dir, name, widths) {
  await mkdir(dir, { recursive: true });
  const meta = await sharp(buffer).metadata();
  const full = meta.width;
  const targets = [...new Set([...widths.filter((width) => width < full), full])].sort((a, b) => a - b);

  for (const width of targets) {
    const resized = await sharp(buffer).resize({ width, withoutEnlargement: true }).toBuffer();
    const base = width === full ? name : `${name}-${width}`;
    const file = (ext) => path.join(dir, `${base}.${ext}`);
    await sharp(resized).jpeg({ quality: 82, mozjpeg: true }).toFile(file("jpg"));
    await sharp(resized).webp({ quality: 78 }).toFile(file("webp"));
    await sharp(resized).avif({ quality: 45 }).toFile(file("avif"));
    const info = await sharp(resized).metadata();
    for (const ext of ["jpg", "webp", "avif"]) {
      const bytes = (await stat(file(ext))).size;
      console.log(`${path.relative(root, file(ext))}  ${info.width}x${info.height}  ${bytes} bytes`);
    }
  }
}

const heroMeta = await sharp(heroSrc).metadata();
const heroTop = Math.round(heroMeta.height * (440 / 1152));
const heroHeight = Math.round(heroMeta.height * (680 / 1152));
const hero = await sharp(heroSrc)
  .rotate()
  .extract({ left: 0, top: heroTop, width: heroMeta.width, height: heroHeight - (heroHeight % 2) })
  .toBuffer();
console.log(`hero crop ${heroMeta.width}x${heroHeight} from ${heroMeta.width}x${heroMeta.height}, top ${heroTop}`);
await writeSet(hero, path.join(root, "public/images/hero"), "hero", [560]);

const bannerMeta = await sharp(bannerSrc).metadata();
const ratio = 3 / 2;
let cropWidth = bannerMeta.width;
let cropHeight = Math.round(cropWidth / ratio);
if (cropHeight > bannerMeta.height) {
  cropHeight = bannerMeta.height;
  cropWidth = Math.round(cropHeight * ratio);
}
cropWidth -= cropWidth % 2;
cropHeight -= cropHeight % 2;
const extraY = bannerMeta.height - cropHeight;
const top = Math.round(extraY * 0.62);
const left = Math.round((bannerMeta.width - cropWidth) / 2);
const banner = await sharp(bannerSrc)
  .rotate()
  .extract({ left, top, width: cropWidth, height: cropHeight })
  .toBuffer();
console.log(`banner crop ${cropWidth}x${cropHeight} from ${bannerMeta.width}x${bannerMeta.height}, top ${top}`);
await writeSet(banner, path.join(root, "public/images/services"), "banner", [768]);
