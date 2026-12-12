import type { Metadata } from "next";
import Link from "next/link";
import { instagramUrl, site } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como o site ${site.name} trata dados pessoais, conforme a LGPD.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

/** Data da última revisão do texto (atualize ao mudar a política). */
const UPDATED_AT = "9 de dezembro de 2026";

export default function PrivacyPage() {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <main id="conteudo" className="bg-paper pt-28 pb-20 text-ink lg:pt-40 lg:pb-32">
      <article className="container-site max-w-[760px]">
        <p className="label text-stone">Atualizada em {UPDATED_AT}</p>
        <h1 className="display mt-4 text-[2.5rem] sm:text-6xl">Política de privacidade</h1>

        <div className="mt-10 flex flex-col gap-8 text-[17px] leading-relaxed text-stone-dark [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
          <section>
            <h2>Quem é o responsável</h2>
            <p>
              Este site pertence a {site.professional.firstName}, personal trainer em{" "}
              {site.location.city}/{site.location.state}, responsável pelo tratamento dos dados
              pessoais descritos aqui, nos termos da Lei Geral de Proteção de Dados (Lei nº
              13.709/2018).
            </p>
          </section>

          <section>
            <h2>O que o site coleta</h2>
            <p>
              Nada diretamente. O site não tem formulários, cadastro, cookies de rastreamento nem
              ferramentas de análise de audiência ou publicidade.
            </p>
          </section>

          <section>
            <h2>Contato pelo WhatsApp e Instagram</h2>
            <p>
              Os botões de contato abrem o WhatsApp ou o Instagram, serviços da Meta, com suas
              próprias políticas de privacidade. As informações que você enviar na conversa (nome,
              telefone, objetivo, histórico de saúde que decidir compartilhar) são usadas somente
              para responder ao seu contato e, se você contratar, para planejar e acompanhar o seu
              treino. Elas não são vendidas nem repassadas a terceiros.
            </p>
          </section>

          <section>
            <h2>Hospedagem</h2>
            <p>
              O site é hospedado pela Cloudflare, que pode registrar dados técnicos de acesso (como
              endereço IP e navegador) por motivos de segurança e funcionamento do serviço.
            </p>
          </section>

          <section>
            <h2>Fotos, depoimentos e resultados de alunos</h2>
            <p>
              Só são publicados com autorização do aluno. Quem quiser remover a própria foto, nome
              ou relato pode pedir a qualquer momento, e o conteúdo será retirado.
            </p>
          </section>

          <section>
            <h2>Seus direitos</h2>
            <p>
              Você pode pedir acesso, correção ou exclusão dos seus dados, ou tirar dúvidas sobre
              esta política, pelo{" "}
              <a href={getWhatsAppUrl("duvida")} {...external}>
                WhatsApp {site.contact.whatsappDisplay}{" "}
                <span className="sr-only">(abre em nova aba)</span>
              </a>{" "}
              ou pelo{" "}
              <a href={instagramUrl} {...external}>
                Instagram @{site.contact.instagram}{" "}
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              .
            </p>
          </section>

          <p>
            <Link href="/">← Voltar para a página inicial</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
