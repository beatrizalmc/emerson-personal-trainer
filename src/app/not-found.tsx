import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PlateBar } from "@/components/ui/PlateBar";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="conteudo" className="flex min-h-[80svh] items-center bg-ink pt-24 pb-16 text-paper">
      <div className="container-site flex flex-col items-start gap-6">
        <PlateBar className="h-11" />
        <p className="label text-mist">Erro 404</p>
        <h1 className="display text-5xl sm:text-7xl">Página não encontrada.</h1>
        <p className="max-w-md text-lg text-mist-light">
          O endereço pode ter mudado ou não existe mais.
        </p>
        <ButtonLink href="/" size="lg">
          Voltar para o início
        </ButtonLink>
      </div>
    </main>
  );
}
