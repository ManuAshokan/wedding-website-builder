import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Builds the web-ready images used by the site.
 *
 * Originals live in `images-original/` (kept out of `public/` so the 500 MB of
 * camera files are never deployed). Each entry below maps one chosen original
 * to the optimised file that `app/content.ts` references.
 *
 * Run with: node scripts/optimize-images.mjs
 */

const root = process.cwd();
const sourceDir = path.join(root, "images-original");
const publicImages = path.join(root, "public", "images");
const outputDir = path.join(publicImages, "optimized");

/** The originals may still sit in public/images before they are moved out. */
async function resolveSource() {
  try {
    await fs.access(sourceDir);
    return sourceDir;
  } catch {
    return publicImages;
  }
}

const images = [
  // Full-bleed hero on the invitation pages (portrait, centre-cropped by CSS).
  { from: "14.jpg", to: "hero.jpg", width: 1800, quality: 78 },
  // Wide hero for desktop (tablets and phones keep the portrait frame above).
  { from: "MAJ00219 copy.jpg", to: "hero-wide.jpg", width: 2000, quality: 78 },
  // Portrait cards on the landing page and invitation sections (4:5 crops).
  { from: "12.jpg", to: "bride.jpg", width: 1000, quality: 78 },
  { from: "09.jpg", to: "groom.jpg", width: 1000, quality: 78 },
  // Gallery — ordered to alternate wide frames and intimate close-ups.
  { from: "01.jpg", to: "gallery-01.jpg", width: 900, quality: 70 },
  { from: "02.jpg", to: "gallery-02.jpg", width: 900, quality: 70 },
  { from: "03.jpg", to: "gallery-03.jpg", width: 900, quality: 70 },
  { from: "05.jpg", to: "gallery-04.jpg", width: 900, quality: 70 },
  { from: "07.jpg", to: "gallery-05.jpg", width: 900, quality: 70 },
  { from: "11.jpg", to: "gallery-06.jpg", width: 900, quality: 70 },
  { from: "13.jpg", to: "gallery-07.jpg", width: 900, quality: 70 },
  { from: "15.jpg", to: "gallery-08.jpg", width: 900, quality: 70 },
  { from: "MAJ00021 copy.jpg", to: "gallery-09.jpg", width: 900, quality: 70 },
  { from: "MAJ00055 copy.jpg", to: "gallery-10.jpg", width: 900, quality: 70 },
  { from: "MAJ00058 copy.jpg", to: "gallery-11.jpg", width: 900, quality: 70 },
  { from: "MAJ00075 copy 2.jpg", to: "gallery-12.jpg", width: 900, quality: 70 },
  { from: "MAJ00099 copy.jpg", to: "gallery-13.jpg", width: 900, quality: 70 },
  { from: "MAJ00153 copy.jpg", to: "gallery-14.jpg", width: 900, quality: 70 },
  { from: "MAJ00269 copy.jpg", to: "gallery-15.jpg", width: 900, quality: 70 },
  { from: "MAJ00388 copy.jpg", to: "gallery-16.jpg", width: 900, quality: 70 },
  { from: "MAJ00519 copy.jpg", to: "gallery-17.jpg", width: 900, quality: 70 },
  { from: "MAJ00641 copy.jpg", to: "gallery-18.jpg", width: 900, quality: 70 },
];

async function main() {
  const source = await resolveSource();
  await fs.mkdir(outputDir, { recursive: true });

  for (const image of images) {
    const input = path.join(source, image.from);
    const output = path.join(outputDir, image.to);

    const info = await sharp(input)
      .rotate()
      .resize({ width: image.width, withoutEnlargement: true })
      .jpeg({ quality: image.quality, mozjpeg: true, progressive: true })
      .toFile(output);

    const kb = Math.round((await fs.stat(output)).size / 1024);
    console.log(
      `${image.from} -> optimized/${image.to} (${info.width}x${info.height}, ${kb} KB)`,
    );
  }

  // Social preview: 1200x630 crop of the hero frame.
  const ogOutput = path.join(publicImages, "og.jpg");
  const og = await sharp(path.join(source, "14.jpg"))
    .rotate()
    .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(ogOutput);

  const ogKb = Math.round((await fs.stat(ogOutput)).size / 1024);
  console.log(`og.jpg (${og.width}x${og.height}, ${ogKb} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
