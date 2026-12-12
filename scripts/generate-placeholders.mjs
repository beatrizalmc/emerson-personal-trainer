/**
 * Gera as fotos PROVISÓRIAS do site (cinza, com legenda "FOTO PROVISÓRIA").
 *
 * Elas existem só para o layout funcionar enquanto as fotos reais não chegam.
 * Para trocar uma foto, substitua o arquivo em src/assets/images/ mantendo o
 * nome (ou ajuste src/config/images.ts) — não é preciso rodar este script.
 *
 * Uso: node scripts/generate-placeholders.mjs
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("src/assets/images");

const placeholders = [
  { file: "hero.jpg", width: 1600, height: 2000, label: "Retrato do Emerson (vertical)" },
  { file: "sobre.jpg", width: 1200, height: 1500, label: "Emerson na academia" },
  { file: "presencial.jpg", width: 1600, height: 900, label: "Emerson orientando um aluno" },
  { file: "online.jpg", width: 1600, height: 900, label: "Aluno treinando com o app" },
];

function svg({ width, height, label }) {
  const unit = Math.min(width, height) / 100;
  const plates = [10, 17, 23, 28]
    .map((h, i) => {
      const w = unit * 1.4;
      const x = width / 2 - unit * 12 + i * unit * 2.4;
      const y = height / 2 - unit * 18 - (h * unit) / 2;
      const fill = i === 3 ? "#D7080F" : "#5A5852";
      return `<rect x="${x}" y="${y}" width="${w}" height="${h * unit}" fill="${fill}"/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#232326"/>
  ${plates}
  <text x="50%" y="${height / 2 + unit * 4}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace"
        font-size="${unit * 3.2}" letter-spacing="${unit * 0.4}" fill="#A9A6A0">FOTO PROVISÓRIA</text>
  <text x="50%" y="${height / 2 + unit * 10}" text-anchor="middle" font-family="DejaVu Sans, sans-serif"
        font-size="${unit * 3.6}" fill="#E9E5DE">${label}</text>
</svg>`;
}

await mkdir(OUT_DIR, { recursive: true });
for (const p of placeholders) {
  await sharp(Buffer.from(svg(p)))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT_DIR, p.file));
  console.log(`✓ ${p.file}`);
}
