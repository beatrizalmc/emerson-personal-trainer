import { expect, test } from "@playwright/test";

test.describe("Página inicial", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("tem título, um único h1 e descrição para buscadores", async ({ page }) => {
    await expect(page).toHaveTitle(/Emerson Personal Trainer/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Treino com direção");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Pirapozinho/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /^https:\/\/[^/]+\/?$/,
    );
  });

  test("todas as âncoras do menu apontam para seções existentes", async ({ page }) => {
    const hrefs = await page
      .locator('a[href^="/#"]')
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")!))]);
    expect(hrefs.length).toBeGreaterThan(4);
    for (const href of hrefs) {
      await expect(page.locator(href.slice(1)), `âncora ${href}`).toHaveCount(1);
    }
  });

  test("todos os links do WhatsApp são válidos e levam mensagem", async ({ page }) => {
    const links = page.locator('a[href^="https://wa.me/"]');
    const count = await links.count();
    expect(count).toBeGreaterThan(8);
    for (let i = 0; i < count; i++) {
      const href = (await links.nth(i).getAttribute("href"))!;
      const url = new URL(href);
      expect(url.pathname).toBe("/5518996633295");
      expect(url.searchParams.get("text")).toMatch(/^Olá, Emerson!/);
    }
  });

  test("links externos abrem em nova aba com rel seguro", async ({ page }) => {
    const external = page.locator('a[target="_blank"]');
    const count = await external.count();
    for (let i = 0; i < count; i++) {
      await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
      await expect(external.nth(i)).toHaveAttribute("rel", /noreferrer/);
    }
  });

  test("FAQ mantém só uma pergunta aberta por vez", async ({ page }) => {
    const questions = page.locator("#duvidas details");
    await questions.nth(0).locator("summary").click();
    await expect(questions.nth(0)).toHaveAttribute("open", "");
    await questions.nth(1).locator("summary").click();
    await expect(questions.nth(1)).toHaveAttribute("open", "");
    await expect(questions.nth(0)).not.toHaveAttribute("open", "");
  });

  test("FAQ funciona pelo teclado", async ({ page }) => {
    const summary = page.locator("#duvidas summary").first();
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#duvidas details").first()).toHaveAttribute("open", "");
  });

  test("não publica marcações de desenvolvimento nem informação pendente", async ({ page }) => {
    const body = page.locator("body");
    await expect(body).not.toContainText("REVISAR");
    await expect(body).not.toContainText("PENDENTE");
    await expect(body).not.toContainText("[número]");
  });

  test("dados estruturados válidos em JSON", async ({ page }) => {
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json!);
    const types = data["@graph"].map((node: { "@type": string }) => node["@type"]);
    expect(types).toEqual(
      expect.arrayContaining(["WebSite", "LocalBusiness", "Person", "FAQPage"]),
    );
  });

  test("a imagem principal carrega com prioridade e as demais com lazy loading", async ({
    page,
  }) => {
    await expect(page.locator("#inicio img")).toHaveAttribute("fetchpriority", "high");
    await expect(page.locator("#inicio img")).toHaveAttribute("loading", "eager");
    await expect(page.locator("#sobre img")).toHaveAttribute("loading", "lazy");
  });
});

test.describe("Menu mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "só no celular");

  test("abre, fecha com Esc e devolve o foco ao botão", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Abrir menu" });
    await button.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Fechar menu" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("fecha ao escolher um link e leva até a seção", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /Método/ })
      .click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("#metodo")).toBeInViewport();
  });

  test("botão flutuante aparece só depois do hero", async ({ page }) => {
    await page.goto("/");
    const floating = page.getByTestId("floating-whatsapp");
    await expect(floating).toHaveAttribute("aria-hidden", "true");
    await page.locator("#atendimento").scrollIntoViewIfNeeded();
    await expect(floating).toHaveAttribute("aria-hidden", "false");
    await page.locator("#rodape").scrollIntoViewIfNeeded();
    await expect(floating).toHaveAttribute("aria-hidden", "true");
  });
});

test.describe("Responsividade", () => {
  for (const width of [320, 375, 768, 1024, 1440, 2560]) {
    test(`sem rolagem horizontal em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("Outras páginas", () => {
  test("política de privacidade", async ({ page }) => {
    await page.goto("/politica-de-privacidade");
    await expect(page.locator("h1")).toHaveText("Política de privacidade");
    await expect(page).toHaveTitle(/Política de privacidade \| Emerson Personal Trainer/);
  });

  test("página 404", async ({ page }) => {
    const response = await page.goto("/pagina-que-nao-existe");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("Página não encontrada");
  });

  test("robots.txt e sitemap.xml", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("<urlset");
  });
});
