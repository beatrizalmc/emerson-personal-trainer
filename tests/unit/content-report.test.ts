/**
 * `npm run check:content` — lista o que ainda falta antes de publicar.
 * Não falha por textos a revisar: serve de checklist para conferir com o Emerson.
 */
import { expect, it } from "vitest";
import { buildContentReport } from "@/lib/content-report";

it("relatório de conteúdo pendente", () => {
  const report = buildContentReport();
  const lines = report.map((r) => `  [${r.status.toUpperCase()}] ${r.area}: ${r.item}`);
  console.log(
    report.length === 0
      ? "\n✓ Tudo aprovado: nenhum texto a revisar, informação pendente ou foto provisória.\n"
      : `\n${report.length} item(ns) para conferir antes de publicar:\n${lines.join("\n")}\n`,
  );
  expect(Array.isArray(report)).toBe(true);
});
