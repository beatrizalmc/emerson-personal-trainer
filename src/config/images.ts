/**
 * Fotos do site.
 *
 * Para trocar uma foto: substitua o arquivo em src/assets/images/ com o MESMO
 * nome (ex.: hero.jpg), atualize o texto alternativo (`alt`) se precisar e mude
 * `placeholder` para false. O build gera as versões otimizadas sozinho.
 *
 * Tamanho recomendado: lado maior com pelo menos 2000 px (hero e sobre na
 * vertical, 4:5; presencial e online na horizontal, 16:9).
 */
export interface SiteImage {
  /** Nome do arquivo em src/assets/images/, sem extensão. */
  name: string;
  /** Descrição da foto para leitores de tela e buscadores. */
  alt: string;
  /** `true` enquanto for a foto provisória. Entra no relatório `npm run check:content`. */
  placeholder: boolean;
}

export const images = {
  hero: {
    name: "hero",
    alt: "Emerson, personal trainer, em retrato na academia",
    placeholder: true,
  },
  sobre: {
    name: "sobre",
    alt: "Emerson acompanhando um treino de musculação",
    placeholder: true,
  },
  presencial: {
    name: "presencial",
    alt: "Emerson orientando a execução de um exercício durante o treino presencial",
    placeholder: true,
  },
  online: {
    name: "online",
    alt: "Aluna treinando com o planejamento da consultoria on-line no celular",
    placeholder: true,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
