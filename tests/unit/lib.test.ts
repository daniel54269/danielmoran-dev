import { readdirSync } from "node:fs";
import { describe, expect, test } from "vitest";
import sitemap from "@/app/sitemap";
import { getAllWork, getFeaturedWork, getWorkBySlug } from "@/lib/work";

const slugs = readdirSync("content/work").map((f) => f.replace(/\.mdx$/, "")).sort();

describe("case studies", () => {
  test("a visitor would see a blank or broken card if a study lost a headline, number or tool list", async () => {
    const all = await getAllWork();
    expect(all.map((w) => w.slug).sort()).toEqual(slugs);
    for (const w of all) {
      for (const field of [w.title, w.client, w.domain, w.role, w.headline, w.description]) {
        expect(field, w.slug).toBeTruthy();
      }
      expect(w.metric.length, w.slug).toBeGreaterThan(0);
      expect(w.stack.length, w.slug).toBeGreaterThan(0);
    }
  });

  test("a visitor would meet the weakest work first if studies lost their order", async () => {
    const orders = (await getAllWork()).map((w) => w.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
    expect((await getFeaturedWork()).every((w) => w.featured)).toBe(true);
  });

  test("a visitor following an old link would get a crash instead of 'not found'", async () => {
    expect(await getWorkBySlug("no-such-study")).toBeNull();
  });

  test("a visitor searching the web would never find a page that the sitemap leaves out", async () => {
    const listed = (await sitemap()).map((e) => new URL(e.url).pathname).sort();
    const pages = readdirSync("app", { recursive: true, encoding: "utf8" })
      .map((f) => f.replaceAll("\\", "/"))
      .filter((f) => /(^|\/)page\.tsx$/.test(f) && !f.includes("["))
      .map((f) => "/" + f.replace(/\/?page\.tsx$/, ""));
    expect(listed).toEqual([...pages, ...slugs.map((s) => `/work/${s}`)].sort());
  });
});
