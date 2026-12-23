// Cuts a full-page screenshot into screen-sized slices for review: node scripts/slice.mjs shots/home-1280.png 900
import sharp from "sharp";
const [file, hArg] = process.argv.slice(2);
const h = Number(hArg ?? 900);
const img = sharp(file);
const { width, height } = await img.metadata();
const n = Math.ceil(height / h);
for (let i = 0; i < n; i++) {
  const top = i * h;
  await sharp(file)
    .extract({ left: 0, top, width, height: Math.min(h, height - top) })
    .toFile(file.replace(".png", `-s${i + 1}.png`));
}
console.log(file, height, "px ->", n, "slices");
