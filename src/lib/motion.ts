import type { CSSProperties } from "react";

/**
 * Atraso da animação de entrada para itens de uma lista: cada item aparece um
 * pouco depois do anterior (efeito "cascata"). Lido pelo CSS em globals.css.
 */
export function revealDelay(index: number, step = 90): CSSProperties {
  return { "--reveal-delay": `${index * step}ms` } as CSSProperties;
}
