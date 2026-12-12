import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Auditoria automática de acessibilidade (axe-core) nas regras WCAG 2.2 A e AA. */
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const path of ["/", "/politica-de-privacidade"]) {
  test(`sem violações de acessibilidade em ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`);
    expect(summary).toEqual([]);
  });
}

test("menu mobile aberto também passa na auditoria", async ({ page, isMobile }) => {
  test.skip(!isMobile, "só no celular");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const results = await new AxeBuilder({ page }).withTags(WCAG).include("dialog").analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});
