import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

// The sitemap names every public page; its addresses point at the live domain, so keep the path only.
async function paths(request: APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();
  const found = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
  expect(found.length).toBeGreaterThan(8);
  return found;
}

const titles: Record<string, string> = {
  "/": "Daniel Moran | AI Marketing & Marketing Engineering",
  "/work": "Work | Daniel Moran",
  "/playbook": "Approach | How I work | Daniel Moran",
  "/creative": "Creative archive | Daniel Moran",
  "/about": "About | Daniel Moran",
  "/stack": "Stack | Daniel Moran",
  "/contact": "Contact | Daniel Moran",
  "/built-with-claude": "Built with Claude Code | Daniel Moran",
};

test("a visitor would hit a broken page: every listed page loads with one headline and no errors", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()} ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${page.url()} ${e.message}`));
  for (const path of await paths(request)) {
    const response = await page.goto(path);
    expect.soft(response?.status(), path).toBe(200);
    await expect.soft(page.locator("h1"), path).toHaveCount(1);
    await expect.soft(page.locator("h1"), path).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("a visitor would see the wrong name on the tab, bookmark or search result", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of await paths(request)) {
    await page.goto(path);
    if (titles[path]) await expect.soft(page, path).toHaveTitle(titles[path]);
    else await expect.soft(page, path).toHaveTitle(/^.{10,} \| Daniel Moran$/);
    seen.add(await page.title());
  }
  expect(seen.size, "two pages share a title").toBe((await paths(request)).length);
});

test("a visitor on a phone would have to scroll sideways", async ({ page, request }, info) => {
  test.skip(info.project.name !== "phone", "phone width only");
  for (const path of await paths(request)) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect.soft(extra, `${path} is wider than the screen by ${extra}px`).toBeLessThanOrEqual(0);
  }
});

// Gathers one kind of address from every page.
async function collect(page: Page, request: APIRequestContext, selector: string, attribute: string) {
  const found = new Set<string>();
  for (const path of await paths(request)) {
    await page.goto(path);
    const values = await page.locator(selector).evaluateAll((els, a) => els.map((el) => el.getAttribute(a)), attribute);
    for (const value of values) if (value) found.add(new URL(value, new URL(path, "http://x")).href);
  }
  return [...found].map((href) => new URL(href));
}

test("a visitor would click a link inside the site that leads nowhere", async ({ page, request }) => {
  const links = (await collect(page, request, "a[href]", "href")).filter((u) => u.host === "x");
  expect(links.length).toBeGreaterThan(10);
  for (const link of links) {
    const response = await request.get(link.pathname);
    expect.soft(response.status(), link.pathname).toBe(200);
    if (link.hash) expect.soft(await response.text(), link.pathname + link.hash).toContain(`id="${link.hash.slice(1)}"`);
  }
});

test("a visitor would see an empty box where a picture, video or link preview should be", async ({ page, request }) => {
  const files = [
    ...(await collect(page, request, "img[src], video[src], source[src]", "src")),
    ...(await collect(page, request, "video[poster]", "poster")),
    // Previews are written with the live domain; the path is what this build has to serve.
    ...(await collect(page, request, 'meta[property="og:image"]', "content")),
  ];
  expect(files.length).toBeGreaterThan(20);
  for (const file of files) {
    const response = await request.head(file.pathname + file.search);
    expect.soft(response.status(), file.pathname + file.search).toBe(200);
  }
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("a visitor, search engine or link preview would read 0 instead of the main numbers", async ({ page }) => {
    await page.goto("/");
    for (const [label, value] of [
      ["Hours / week saved", "~60"],
      ["Leads into the CRM / week", "1,800+"],
      ["Posts/mo automated", "30+"],
      ["MCP tools shipped", "13"],
    ] as const) {
      const tile = page.locator("#highlights .card-lift").filter({ hasText: label });
      await expect.soft(tile.locator(".text-3xl"), label).toHaveText(value);
    }

    await page.goto("/work");
    const card = page.locator('main a[href="/work/weg-paid-media"]');
    for (const value of ["27", "72", "~60 hrs / week"]) await expect.soft(card.getByText(value, { exact: true })).toBeVisible();

    await page.goto("/work/nokkomo-amazon-ads");
    for (const value of ["5.7% → 8.9%", "1 → 70"]) await expect.soft(page.getByText(value, { exact: true })).toBeVisible();
  });
});

// Presses Tab until the wanted control has focus, as a keyboard user would.
async function tabTo(page: Page, name: string) {
  const target = page.getByRole("link", { name, exact: true }).or(page.getByRole("button", { name, exact: true }));
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press("Tab");
    if (await target.and(page.locator(":focus")).count()) return;
  }
  throw new Error(`"${name}" cannot be reached with the keyboard`);
}

test("a visitor using only a keyboard could not get around with the menu", async ({ page }, info) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  if (info.project.name === "phone") {
    await tabTo(page, "Open menu");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
  }
  await tabTo(page, "Stack");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/stack$/);
});

test("a visitor on a phone could not tap anything after choosing a page from the menu", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "the slide-in menu exists on phones only");
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Stack" }).click();
  await expect(page).toHaveURL(/\/stack$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("a visitor who turns the phone sideways with the menu open would be left with a frozen page", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "the slide-in menu exists on phones only");
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.setViewportSize({ width: 932, height: 430 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("link", { name: "Get in touch" }).click({ trial: true });
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("a visitor on a phone could not close the menu and get back to the page", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "the slide-in menu exists on phones only");
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("a keyboard or screen reader visitor would be left behind the open menu, or lost after closing it", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "the slide-in menu exists on phones only");
  await page.goto("/contact", { waitUntil: "networkidle" });
  await tabTo(page, "Open menu");
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.locator(":focus")).toHaveCount(1);
  // More presses than the menu has links: focus must never land on the page behind it.
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !!document.activeElement?.closest("#main"))).toBe(false);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("a visitor with a mistyped address would be stuck without a way back", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Back home" }).click();
  await expect(page).toHaveURL(/\/$/);
});
