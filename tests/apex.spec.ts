import { expect, test } from "@playwright/test";
import type { Route } from "@playwright/test";

test.beforeEach(async ({ context, baseURL }) => {
  await context.route("**/*", async (route: Route) => {
    if (new URL(route.request().url()).origin === baseURL) {
      await route.continue();
    } else {
      await route.abort();
    }
  });
});

test("comparison responds to keyboard and shows visible focus", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider", { name: /comparar o veículo/i });
  await slider.focus();
  await expect(slider).toBeFocused();
  await expect(slider.locator("..")).not.toHaveCSS("box-shadow", "none");
  await expect(slider).toHaveValue("55");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("56");
  await expect(slider).toHaveAttribute("aria-valuetext", "56% da imagem depois visível");
  await slider.press("Home");
  await expect(slider).toHaveValue("0");
  await slider.press("End");
  await expect(slider).toHaveValue("100");
});

test.describe("mobile touch viewport", () => {
  test.use({ viewport: { width: 320, height: 720 }, isMobile: true, hasTouch: true,
    deviceScaleFactor: 2 });

  test("comparison drags by touch and page has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const slider = page.getByRole("slider");
    await slider.scrollIntoViewIfNeeded();
    const box = await slider.boundingBox();
    if (!box) throw new Error("Comparison control missing");
    const y = box.y + box.height / 2;
    const client = await page.context().newCDPSession(page);
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart", touchPoints: [{ x: box.x + box.width * 0.55, y }],
    });
    for (const position of [0.65, 0.75, 0.85]) {
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [{ x: box.x + box.width * position, y }],
      });
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    expect(Number(await slider.inputValue())).toBeGreaterThan(70);
  });
});

test("demo form previews allowed sample data without opening WhatsApp", async ({ page, context }) => {
  const whatsappRequests: string[] = [];
  context.on("request", (request) => {
    if (new URL(request.url()).hostname === "wa.me") whatsappRequests.push(request.url());
  });
  await page.goto("/");
  const form = page.locator("#contato form");
  const submit = form.getByRole("button", { name: /preparar mensagem/i });
  const previewLink = form.getByRole("link", { name: /abrir exemplo no whatsapp/i });
  const originalPageCount = context.pages().length;

  await expect(form.getByRole("textbox", { name: "Nome" })).not.toBeEditable();
  await submit.click();
  await expect(previewLink).toHaveCount(0);
  await form.getByLabel("Veículo").selectOption("Porsche Macan");
  await form.getByLabel("Serviço de interesse").selectOption("Vitrificação cerâmica");
  await form.getByLabel("Observações").selectOption("Priorizar a pintura");
  await submit.click();
  await expect(form.getByText("Prévia pronta. Nenhuma mensagem foi enviada.")).toBeVisible();
  expect(context.pages()).toHaveLength(originalPageCount);
  expect(whatsappRequests).toEqual([]);

  const href = await previewLink.getAttribute("href");
  if (!href) throw new Error("Missing explicit WhatsApp preview link");
  const url = new URL(href);
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe("/");
  expect(url.searchParams.get("text")).toBe([
    "Mensagem fictícia para a demonstração Apex Performance.",
    "Veículo: Porsche Macan",
    "Interesse: Vitrificação cerâmica",
    "Observações: Priorizar a pintura",
  ].join("\n"));
  await expect(previewLink).toHaveAttribute("rel", "noopener noreferrer");
  await form.getByLabel("Veículo").selectOption("BMW M340i");
  await expect(previewLink).toHaveCount(0);
});

test("fictional indicators and testimonials are visibly labeled", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Indicadores fictícios", { exact: true })).toBeVisible();
  await expect(page.getByText(/^Depoimentos fictícios, escritos/)).toBeVisible();
});

test("short mobile menu scrolls internally and escape restores toggle focus", async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 320 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /abrir menu/i });
  await toggle.click();
  const menu = page.getByRole("navigation", { name: "Navegação mobile" });
  const menuPanel = page.locator("#mobile-navigation");
  const contactLink = menu.getByRole("link", { name: "Solicitar avaliação" });
  await contactLink.focus();
  expect(await menuPanel.evaluate((panel) => panel.scrollTop)).toBeGreaterThan(0);
  await expect(contactLink).toBeInViewport();
  await contactLink.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
