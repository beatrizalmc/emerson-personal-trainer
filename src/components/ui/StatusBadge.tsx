import { isDevelopment } from "@/lib/content";
import type { ContentStatus } from "@/types/content";

/**
 * Selo visível SOMENTE em desenvolvimento (`npm run dev`), marcando textos a
 * revisar e informações pendentes. No site publicado não aparece.
 */
export function StatusBadge({ status }: { status: ContentStatus }) {
  if (!isDevelopment || status === "aprovado") return null;
  return (
    <span
      className="ml-2 inline-block border border-dashed border-[#8a6d00] bg-[#ffe9a8] px-1.5 py-0.5 align-middle font-mono text-[10px] font-normal tracking-[0.08em] text-[#3a2e00] normal-case"
      title="Visível só em desenvolvimento"
    >
      {status === "pendente" ? "PENDENTE" : "REVISAR"}
    </span>
  );
}
