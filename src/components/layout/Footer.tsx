import Image from "next/image";
import Link from "next/link";
import logoCompleto from "@/assets/brand/logo-completo-escuro.svg";
import { instagramUrl, site } from "@/config/site";
import { navigation } from "@/data/navigation";
import { isVisible } from "@/lib/content";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/StatusBadge";

/** Link do rodapé: sublinhado que cresce da esquerda ao passar o mouse. */
const linkClass =
  "relative inline-flex items-center gap-2.5 py-1.5 transition-colors duration-300 hover:text-paper focus-visible:text-paper after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100";

/**
 * Rodapé: marca à esquerda; navegação e contato agrupados à direita.
 * No celular: marca em cima e as duas listas lado a lado.
 */
export function Footer() {
  const { contact, location, professional, developer } = site;
  const cref = professional.cref;
  const year = new Date().getFullYear();
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <footer id="rodape" className="border-t border-graphite-2 bg-ink text-mist">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <Image src={logoCompleto} alt={site.name} className="h-24 w-auto self-start" />
          <p className="max-w-xs text-[15px] leading-relaxed">
            Personal trainer em {location.city}/{location.state} e região e consultoria on-line.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 min-[360px]:grid-cols-[auto_auto] min-[360px]:justify-between lg:col-span-6 lg:col-start-7 lg:justify-end lg:gap-20">
          <nav aria-label="Rodapé">
            <h2 className="label mb-4 text-paper">Navegação</h2>
            <ul className="flex flex-col gap-1 text-[15px]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label mb-4 text-paper">Contato</h2>
            <ul className="flex flex-col gap-1 text-[15px]">
              <li>
                <a href={getWhatsAppUrl("geral")} {...external} className={linkClass}>
                  <WhatsAppIcon size={16} />
                  {contact.whatsappDisplay}{" "}
                  <span className="sr-only">(WhatsApp, abre em nova aba)</span>
                </a>
              </li>
              <li>
                <a href={instagramUrl} {...external} className={linkClass}>
                  <InstagramIcon size={16} />@{contact.instagram}{" "}
                  <span className="sr-only">(Instagram, abre em nova aba)</span>
                </a>
              </li>
            </ul>
          </div>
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
            <Link href="/politica-de-privacidade" className={linkClass}>
              Política de privacidade
            </Link>
            {developer.name && (
              <p>
                Site por{" "}
                {developer.url ? (
                  <a href={developer.url} {...external} className={linkClass}>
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
