import { defineConfig, devices } from "@playwright/test";

/**
 * Testes de ponta a ponta no site já construído (pasta out/).
 * Rode `npm run build` antes. Na primeira vez: `npx playwright install chromium`.
 * Para usar o Google Chrome instalado na máquina: PW_CHANNEL=chrome npm run test:e2e
 */
const channel = process.env.PW_CHANNEL;
const port = 4173;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
    ...(channel ? { channel } : {}),
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx serve out -l ${port} --no-port-switching`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
