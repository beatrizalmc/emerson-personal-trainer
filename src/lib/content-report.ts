/**
 * Relatório do que falta antes de publicar: textos a revisar, informações
 * pendentes e fotos provisórias. Exibido por `npm run check:content`.
 */
import { images } from "@/config/images";
import { site } from "@/config/site";
import { servicosAvulsos, servicosPrincipais } from "@/data/atendimento";
import { faq } from "@/data/faq";
import { metodo } from "@/data/metodo";
import { objetivos } from "@/data/objetivos";
import { apresentacao, principios } from "@/data/sobre";
import type { ContentStatus } from "@/types/content";

export interface ReportItem {
  area: string;
  item: string;
  status: Exclude<ContentStatus, "aprovado"> | "foto provisória";
}

export function buildContentReport(): ReportItem[] {
  const report: ReportItem[] = [];
  const add = (area: string, item: string, status: ContentStatus) => {
    if (status !== "aprovado") report.push({ area, item, status });
  };

  const { professional } = site;
  add("Profissional", "Número do CREF", professional.cref.status);
  add("Profissional", "Experiência", professional.experience.status);
  professional.education.forEach((e) => add("Profissional", e.label, e.status));
  add("Sobre", "Texto de apresentação", apresentacao.status);
  principios.forEach((p) => add("Sobre · princípios", p.title, p.status));
  objetivos.forEach((o) => add("Objetivos", o.title, o.status));
  servicosPrincipais.forEach((s) => add("Atendimento", s.title, s.status));
  servicosAvulsos.forEach((s) => add("Atendimento · avulsos", s.title, s.status));
  metodo.forEach((m) => add("Método", m.title, m.status));
  faq.forEach((f) => add("Dúvidas", f.question, f.status));

  Object.values(images).forEach((img) => {
    if (img.placeholder)
      report.push({ area: "Fotos", item: `${img.name} — ${img.alt}`, status: "foto provisória" });
  });

  return report;
}
