import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imagesDir = path.join(process.cwd(), "public", "images");
const outputDir = path.join(imagesDir, "optimized");

const MAX_EDGE = 1800;
const QUALITY = 82;

async function main() {
  await fs.mkdir(outputDir, { recursive: true });

  const files = (await fs.readdir(imagesDir)).filter((file) =>
    /\.(jpe?g)$/i.test(file),
  );

  for (const file of files) {
    const input = path.join(imagesDir, file);
    const output = path.join(
      outputDir,
      `${path.parse(file).name.toLowerCase()}.jpg`,
    );

    const info = await sharp(input)
      .rotate()
      .resize({
        width: MAX_EDGE,
        height: MAX_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(output);

    console.log(
      `${file} -> ${path.relative(process.cwd(), output)} (${info.width}x${info.height})`,
    );
  }

  // Social preview: 1200x630 crop, focused on the couple.
  const ogOutput = path.join(imagesDir, "og.jpg");
  const og = await sharp(path.join(imagesDir, "MAJ00768.JPG"))
    .rotate()
    .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toFile(ogOutput);

  console.log(
    `MAJ00768.JPG -> ${path.relative(process.cwd(), ogOutput)} (${og.width}x${og.height})`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
