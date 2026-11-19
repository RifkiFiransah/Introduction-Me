import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("src/assets");

const targets = [
  { dir: "experience", width: 1600, quality: 78 },
  { dir: "projects", width: 1200, quality: 80, only: ["mbg.png"] },
  { dir: "sertifikats", width: 1000, quality: 80 },
];

async function formatSize(file) {
  const info = await stat(file);
  return `${(info.size / 1024).toFixed(0)} KB`;
}

for (const target of targets) {
  const dir = path.join(root, target.dir);
  const files = (await readdir(dir)).filter(
    (file) =>
      /\.(png|jpe?g)$/i.test(file) &&
      (!target.only || target.only.includes(file)),
  );

  for (const file of files) {
    const input = path.join(dir, file);
    const output = path.join(dir, file.replace(/\.(png|jpe?g)$/i, ".webp"));

    await sharp(input)
      .rotate()
      .resize({
        width: target.width,
        height: target.width,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: target.quality, effort: 5 })
      .toFile(output);

    console.log(
      `${target.dir}/${file} -> ${path.basename(output)} (${await formatSize(input)} -> ${await formatSize(output)})`,
    );
  }
}

const portrait = path.join(root, "rifkifiransah.JPG");
for (const width of [480, 800, 1000]) {
  const output = path.resolve(`public/images/portrait-${width}.webp`);
  await sharp(portrait)
    .rotate()
    .resize({ width, height: Math.round(width * 1.25), fit: "cover" })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
  console.log(
    `rifkifiransah.JPG -> public/images/portrait-${width}.webp (${await formatSize(output)})`,
  );
}

const faviconSource = path.resolve("src/assets/rifkifiransah.JPG");
await sharp(faviconSource)
  .rotate()
  .resize({ width: 192, height: 192, fit: "cover" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.resolve("public/favicon-192.jpg"));
console.log(
  `public/rifkifiransah.JPG -> public/favicon-192.jpg (${await formatSize(faviconSource)} -> ${await formatSize(path.resolve("public/favicon-192.jpg"))})`,
);

const ogPortrait = await sharp(portrait)
  .rotate()
  .resize({ width: 630, height: 630, fit: "cover", position: "centre" })
  .grayscale()
  .toBuffer();

const ogOverlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#f6f1e7"/>
    <rect x="0" y="0" width="1200" height="10" fill="#a63d21"/>
    <rect x="80" y="150" width="56" height="2" fill="#a63d21"/>
    <text x="80" y="300" font-family="Georgia, serif" font-size="82" fill="#1b1915">Rifki</text>
    <text x="80" y="384" font-family="Georgia, serif" font-size="82" fill="#1b1915">Firansah</text>
    <text x="82" y="448" font-family="Arial, sans-serif" font-size="25" fill="#1b1915">Fullstack &amp; Backend Developer</text>
    <text x="82" y="540" font-family="Arial, sans-serif" font-size="19" fill="#1b1915" opacity="0.65">Laravel � React � Node.js � RESTful API</text>
  </svg>
`);

await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#f6f1e7" },
})
  .composite([
    { input: ogPortrait, left: 570, top: 0 },
    { input: ogOverlay, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.resolve("public/og-cover.jpg"));
console.log(`public/og-cover.jpg (${await formatSize(path.resolve("public/og-cover.jpg"))})`);