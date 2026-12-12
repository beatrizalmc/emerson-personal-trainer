import type { ContentStatus, WithStatus } from "@/types/content";

/** `true` em `npm run dev` e nos testes; `false` no build de produção. */
export const isDevelopment = process.env.NODE_ENV !== "production";

/**
 * Diz se um item pode aparecer na página.
 * Itens "pendente" só aparecem em desenvolvimento (com o selo PENDENTE),
 * para que informação faltando nunca chegue ao site publicado.
 */
export function isVisible(status: ContentStatus, dev: boolean = isDevelopment): boolean {
  return status !== "pendente" || dev;
}

/** Filtra uma lista, mantendo só os itens que podem aparecer. */
export function visibleItems<T extends WithStatus>(
  items: readonly T[],
  dev: boolean = isDevelopment,
): T[] {
  return items.filter((item) => isVisible(item.status, dev));
}
