
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const imageFolders = [
  "public/images/cities",
  "public/images/screenshots",
];

const singleImages = [
  "public/images/Travel-Girl-Cat.webp",
  "public/images/hotel-placeholder.webp",
];

async function optimizeImage(inputPath) {
  const outputPath = inputPath.replace(/\.(png|jpe?g)$/i, ".webp");

  const original = await fs.stat(inputPath);

  await sharp(inputPath)
    .webp({ quality: 85, effort: 5 })
    .toFile(outputPath);

  const optimized = await fs.stat(outputPath);

  const reduction =
    ((original.size - optimized.size) / original.size) * 100;

  console.log(`
${path.basename(inputPath)}
Original: ${(original.size / 1024).toFixed(1)} KB
Optimized: ${(optimized.size / 1024).toFixed(1)} KB
Reduction: ${reduction.toFixed(1)}%
-----------------------------`);
}

async function main() {
  const images = [...singleImages];

  for (const folder of imageFolders) {
    const files = await fs.readdir(folder);

    const imageFiles = files
      .filter((file) => /\.(png|jpe?g)$/i.test(file))
      .map((file) => path.join(folder, file));

    images.push(...imageFiles);
  }

  for (const imagePath of images) {
    await optimizeImage(imagePath);
  }

  console.log("\nImage optimization completed!");
}

main().catch(console.error);
