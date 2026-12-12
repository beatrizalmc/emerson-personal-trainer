import Image from "next/image";
import Link from "next/link";
import logoCompleto from "@/assets/brand/logo-completo-escuro.svg";
import { instagramUrl, site } from "@/config/site";
import { navigation } from "@/data/navigation";
import { isVisible } from "@/lib/content";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function Footer() {
  const { contact, location, professional, developer } = site;
  const cref = professional.cref;
  const year = new Date().getFullYear();
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <footer id="rodape" className="border-t border-graphite-2 bg-ink text-mist">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Image src={logoCompleto} alt={site.name} className="h-24 w-auto self-start" />
          <p className="max-w-xs text-[15px] leading-relaxed">
            Personal trainer presencial em {location.city}/{location.state} e consultoria on-line.
          </p>
        </div>

        <nav aria-label="Rodapé" className="lg:col-span-2">
          <h2 className="label mb-4 text-paper">Navegação</h2>
          <ul className="flex flex-col gap-1 text-[15px]">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-1.5 hover:text-paper hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="label mb-4 text-paper">Contato</h2>
          <ul className="flex flex-col gap-1 text-[15px]">
            <li>
              <a
                href={getWhatsAppUrl("geral")}
                {...external}
                className="inline-block py-1.5 hover:text-paper hover:underline"
              >
                WhatsApp {contact.whatsappDisplay}{" "}
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={instagramUrl}
                {...external}
                className="inline-block py-1.5 hover:text-paper hover:underline"
              >
                Instagram @{contact.instagram} <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="label mb-4 text-paper">Atendimento</h2>
          <ul className="flex flex-col gap-2 text-[15px] leading-relaxed">
            <li>
              Presencial em {location.city}/{location.state}
            </li>
            <li>{location.nearby.join(" e ")} sob consulta</li>
            <li>Consultoria on-line</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-graphite-2">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
            {isVisible(cref.status) && (
              <>
                {" · "}CREF {cref.number || "[número]"}
                <StatusBadge status={cref.status} />
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/politica-de-privacidade"
              className="py-1.5 hover:text-paper hover:underline"
            >
              Política de privacidade
            </Link>
            {developer.name && (
              <p>
                Site por{" "}
                {developer.url ? (
                  <a href={developer.url} {...external} className="underline hover:text-paper">
                    {developer.name} <span className="sr-only">(abre em nova aba)</span>
                  </a>
                ) : (
                  developer.name
                )}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
