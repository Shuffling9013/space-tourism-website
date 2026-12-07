import test from "node:test";

import { chromium, expect, type Locator, type Page } from "@playwright/test";

test("navigation", async (t) => {
  await using browser = await chromium.launch();
  await using context = await browser.newContext();

  let page: Page;
  let tabs: Record<"home" | "dest" | "crew" | "tech", Locator>;
  let panels: Record<"home" | "dest" | "crew" | "tech", Locator>;

  t.beforeEach(async () => {
    page = await context.newPage();
    tabs = {
      home: page.getByRole("tab", { name: "home" }),
      dest: page.getByRole("tab", { name: "destination" }),
      crew: page.getByRole("tab", { name: "crew" }),
      tech: page.getByRole("tab", { name: "technology" }),
    };
    panels = {
      home: page.getByRole("tabpanel", { name: "home" }),
      dest: page.getByRole("tabpanel", { name: "destination" }),
      crew: page.getByRole("tabpanel", { name: "crew" }),
      tech: page.getByRole("tabpanel", { name: "technology" }),
    };
    await page.goto("localhost:3000");
  });

  t.afterEach(() => page.close());

  await t.test("first tab selected by default", async () => {
    await expect(tabs.home).toHaveAttribute("aria-selected", "true");
    await expect(tabs.dest).not.toHaveAttribute("aria-selected", "true");
    await expect(tabs.crew).not.toHaveAttribute("aria-selected", "true");
    await expect(tabs.tech).not.toHaveAttribute("aria-selected", "true");
    await expect(panels.home).toBeVisible();
    await expect(panels.dest).not.toBeVisible();
    await expect(panels.crew).not.toBeVisible();
    await expect(panels.tech).not.toBeVisible();
  });

  await t.test("move focus forward", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");

    await expect(tabs.dest).toBeFocused();
  });

  await t.test("move focus backword", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");

    await expect(tabs.crew).toBeFocused();
  });

  await t.test("move focus between", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowRight");

    await expect(tabs.home).toBeFocused();
  });

  await t.test("press space to select tabs", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Space");

    await expect(tabs.home).not.toHaveAttribute("aria-selected", "true");
    await expect(tabs.home).not.toBeFocused();
    await expect(panels.home).not.toBeVisible();
    await expect(tabs.tech).toHaveAttribute("aria-selected", "true");
    await expect(tabs.tech).toBeFocused();
    await expect(panels.tech).toBeVisible();
  });

  await t.test("press enter to select tabs", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");

    await expect(tabs.home).not.toHaveAttribute("aria-selected", "true");
    await expect(tabs.home).not.toBeFocused();
    await expect(panels.home).not.toBeVisible();
    await expect(tabs.dest).toHaveAttribute("aria-selected", "true");
    await expect(tabs.dest).toBeFocused();
    await expect(panels.dest).toBeVisible();
  });

  await t.test("click button to select tabs", async () => {
    await tabs.dest.click();

    await expect(tabs.home).not.toHaveAttribute("aria-selected", "true");
    await expect(tabs.home).not.toBeFocused();
    await expect(panels.home).not.toBeVisible();
    await expect(tabs.dest).toHaveAttribute("aria-selected", "true");
    await expect(tabs.dest).toBeFocused();
    await expect(panels.dest).toBeVisible();
  });

  await t.test("selected tab remain focus", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");

    await expect(tabs.home).toBeFocused();
  });

  await t.test("press enter on the big button at home", async () => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");

    await expect(tabs.dest).toBeFocused();
    await expect(tabs.dest).toHaveAttribute("aria-selected", "true");
  });

  await t.test("navigation in destination page", async () => {
    await tabs.dest.click();
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");

    await expect(page.getByRole("article")).toContainText("Mars");

    await page.keyboard.press("ArrowRight");

    await expect(page.getByRole("article")).toContainText("Europa");
  });

  await t.test("navigation in crews page", async () => {
    await tabs.crew.click();
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowRight");

    await expect(page.getByRole("article")).toContainText("Mark Shuttleworth");

    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");

    await expect(page.getByRole("article")).toContainText("Douglas Hurley");
  });

  await t.test("navigation in technology page", async () => {
    await tabs.tech.click();
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");

    await expect(page.getByRole("article")).toContainText("Spaceport");

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");

    await expect(page.getByRole("article")).toContainText("Launch vehicle");
  });
});
