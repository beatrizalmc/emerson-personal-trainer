import localFont from "next/font/local";

/**
 * Fontes hospedadas no próprio site (licença SIL OFL), sem depender do Google
 * Fonts em tempo de execução: carregam mais rápido e não expõem o visitante a
 * terceiros. O next/font gera o @font-face e pré-carrega os arquivos.
 */

/** Archivo variável: peso 100–900 e largura 62–125% num único arquivo. */
export const archivo = localFont({
  src: "../assets/fonts/archivo-variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const jetbrainsMono = localFont({
  src: [
    { path: "../assets/fonts/jetbrains-mono-400.woff2", weight: "400" },
    { path: "../assets/fonts/jetbrains-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false, // usada em rótulos pequenos; não vale a pena bloquear o carregamento
});
