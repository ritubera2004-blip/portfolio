import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const TMP = "/tmp";
const OUT = "public/certificates";

async function run() {
  const files = fs
    .readdirSync(TMP)
    .filter((f) => f.startsWith("cert-") && f.endsWith(".jpg"));

  for (const f of files) {
    const inPath = path.join(TMP, f);
    const outPath = path.join(OUT, f);
    await sharp(inPath)
      .resize({ width: 1400, withoutEnlargement: true })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(outPath);
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    console.log(`✓ ${f} → ${kb} KB`);
  }
  console.log(`Optimized ${files.length} certificate images into ${OUT}`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
