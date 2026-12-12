/**
 * Situação de cada informação do site:
 * - "aprovado": confirmado pelo Emerson; aparece normalmente.
 * - "revisar":  texto proposto, ainda não validado. Aparece no site, mas em
 *               desenvolvimento ganha o selo "REVISAR" e entra no relatório
 *               `npm run check:content`.
 * - "pendente": informação que ainda falta (ex.: número do CREF). Em
 *               desenvolvimento aparece com o selo "PENDENTE"; no build de
 *               produção fica oculta.
 */
export type ContentStatus = "aprovado" | "revisar" | "pendente";

export interface WithStatus {
  status: ContentStatus;
}
