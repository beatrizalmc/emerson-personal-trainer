/**
 * Otimiza as fotos de src/assets/images/ para a web.
 *
 * Para cada imagem (jpg, jpeg, png ou webp) gera versões AVIF e WebP em várias
 * larguras em public/images/opt/ e escreve src/assets/images/manifest.json, que o
 * componente <Picture /> usa para montar o srcset com largura e altura corretas
 * (evitando deslocamento de layout).
 *
 * O nome de cada arquivo gerado leva um hash do conteúdo: ao trocar uma foto, o
 * endereço muda e o navegador não mostra a versão antiga guardada em cache.
 *
 * Roda sozinho antes de `npm run dev`, `npm run build` e `npm test`.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR = path.resolve("src/assets/images");
const OUT_DIR = path.resolve("public/images/opt");
const MANIFEST = path.join(SRC_DIR, "manifest.json");
const PUBLIC_PREFIX = "/images/opt";
const WIDTHS = [480, 800, 1200, 1600, 2000];
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SRC_DIR)).filter((f) => EXTENSIONS.has(path.extname(f).toLowerCase()));
const manifest = {};

for (const file of files.sort()) {
  const name = path.parse(file).name;
  const input = await readFile(path.join(SRC_DIR, file));
  const hash = createHash("sha256").update(input).digest("hex").slice(0, 8);
  // .rotate() aplica a orientação EXIF (fotos de celular) antes de redimensionar.
  const base = sharp(input).rotate();
  const { width, height } = await base.metadata();
  const widths = WIDTHS.filter((w) => w < width).concat(width);
  const entry = { width, height, avif: [], webp: [] };

  for (const w of widths) {
    for (const format of ["avif", "webp"]) {
      const outName = `${name}-${hash}-${w}.${format}`;
      const pipeline = base.clone().resize({ width: w, withoutEnlargement: true });
      const output =
        format === "avif"
          ? pipeline.avif({ quality: 55, effort: 4 })
          : pipeline.webp({ quality: 74 });
      await output.toFile(path.join(OUT_DIR, outName));
      entry[format].push({ src: `${PUBLIC_PREFIX}/${outName}`, width: w });
    }
  }
  manifest[name] = entry;
  console.log(`✓ ${file} → ${widths.length} tamanhos (AVIF + WebP)`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Manifesto: ${path.relative(process.cwd(), MANIFEST)}`);
