import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { archivo, jetbrainsMono } from "./fonts";
import "./globals.css";

/**
 * SEO e compartilhamento. O Next.js transforma este objeto nas tags do <head>
 * (title, description, Open Graph, Twitter, canonical...).
 * A imagem de compartilhamento vem de src/app/opengraph-image.png e o favicon
 * de src/app/icon.svg (convenções de arquivo do Next.js).
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.language} className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Marca que o JavaScript está ativo: só então as animações de entrada escondem o conteúdo. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only z-50 bg-paper px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <RevealObserver />
      </body>
    </html>
  );
}
