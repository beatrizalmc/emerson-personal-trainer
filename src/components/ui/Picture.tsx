import { preload } from "react-dom";
import manifestJson from "@/assets/images/manifest.json";
import { images, type ImageKey } from "@/config/images";

interface Source {
  src: string;
  width: number;
}
interface ManifestEntry {
  width: number;
  height: number;
  avif: Source[];
  webp: Source[];
}
const manifest = manifestJson as Record<string, ManifestEntry>;

interface PictureProps {
  /** Chave de src/config/images.ts (hero, sobre...). */
  image: ImageKey;
  /** Largura ocupada na tela, para o navegador escolher o tamanho certo. */
  sizes: string;
  /** Imagem principal da página: carrega primeiro, sem lazy loading. */
  priority?: boolean;
  className?: string;
}

const srcSet = (sources: Source[]) => sources.map((s) => `${s.src} ${s.width}w`).join(", ");

/**
 * Foto responsiva em AVIF/WebP gerada por scripts/optimize-images.mjs.
 * Informa largura e altura reais (evita "pulos" de layout) e usa lazy loading
 * em tudo que não é prioritário.
 */
export function Picture({ image, sizes, priority = false, className }: PictureProps) {
  const { name, alt } = images[image];
  const entry = manifest[name];
  if (!entry) {
    throw new Error(
      `Imagem "${name}" não encontrada. Rode "npm run images" e confira src/assets/images/.`,
    );
  }
  const fallback = entry.webp.find((s) => s.width >= 1200) ?? entry.webp[entry.webp.length - 1];

  if (priority) {
    // Pede ao navegador para baixar a foto principal o quanto antes (melhora o LCP).
    preload(fallback.src, {
      as: "image",
      imageSrcSet: srcSet(entry.avif),
      imageSizes: sizes,
      type: "image/avif",
      fetchPriority: "high",
    });
  }

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(entry.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(entry.webp)} sizes={sizes} />
      <img
        src={fallback.src}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
