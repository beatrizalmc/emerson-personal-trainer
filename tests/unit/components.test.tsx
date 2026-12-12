import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { faq } from "@/data/faq";
import { Faq } from "@/components/sections/Faq";
import { Historias } from "@/components/sections/Historias";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getWhatsAppUrl } from "@/lib/whatsapp";

describe("<WhatsAppButton />", () => {
  it("abre o WhatsApp certo em nova aba, com rel seguro e aviso para leitores de tela", () => {
    render(<WhatsAppButton topic="online">Quero a consultoria</WhatsAppButton>);
    const link = screen.getByRole("link", { name: /^quero a consultoria \(abre em nova aba\)$/i });
    expect(link).toHaveAttribute("href", getWhatsAppUrl("online"));
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("<Faq />", () => {
  it("renderiza um accordion nativo, com uma pergunta aberta por vez", () => {
    const { container } = render(<Faq number="05" />);
    const details = container.querySelectorAll("details");
    expect(details).toHaveLength(faq.length);
    details.forEach((d) => expect(d).toHaveAttribute("name", "faq"));
    expect(
      screen.getByRole("heading", { level: 2, name: "Perguntas frequentes" }),
    ).toBeInTheDocument();
  });

  it("cada pergunta tem um <summary> com o texto da pergunta", () => {
    const { container } = render(<Faq number="05" />);
    const first = container.querySelector("details")!;
    expect(within(first).getByText(faq[0].question).closest("summary")).not.toBeNull();
  });
});

describe("<Historias />", () => {
  it("não renderiza nada enquanto não houver histórias autorizadas", () => {
    const { container } = render(<Historias number="05" />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("<StatusBadge />", () => {
  it("mostra o selo em desenvolvimento e nada para itens aprovados", () => {
    const { rerender, container } = render(<StatusBadge status="revisar" />);
    expect(screen.getByText("REVISAR")).toBeInTheDocument();
    rerender(<StatusBadge status="aprovado" />);
    expect(container).toBeEmptyDOMElement();
  });
});
