import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { chromium } from "playwright";
import { parseDecklist } from "../extension/lib/parseDecklist.js";
import { EXAMPLE_DECKLIST, EXPECTED_TOKEN_LIST, cardsByName } from "./support/exampleDeck.js";

const ADJUSTED_LIST = EXPECTED_TOKEN_LIST.replace("1 Treasure", "3 Treasure")
  .replace("1 Frog Lizard", "4 Frog Lizard")
  .replace("\n1 Map", "");

const chromePath = process.env.CHROME_FOR_TESTING ?? "/tmp/cft/chrome-linux64/chrome";

test("loaded extension adjusts token quantities and copies the print list", { skip: !existsSync(chromePath) && "Chrome for Testing is not installed" }, async () => {
  const userDataDir = await mkdtemp(path.join(tmpdir(), "mtg-ext-"));
  const extensionPath = path.resolve("extension");
  const names = [...new Set(parseDecklist(EXAMPLE_DECKLIST).map((entry) => entry.name))];
  const library = cardsByName(names);
  const context = await chromium.launchPersistentContext(userDataDir, {
    executablePath: chromePath,
    headless: false,
    viewport: { width: 1100, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
    ignoreDefaultArgs: ["--disable-extensions"],
    args: [
      `--disable-extensions-except=${extensionPath}`,
      `--load-extension=${extensionPath}`,
      "--no-sandbox",
    ],
  });

  try {
    let [worker] = context.serviceWorkers();
    if (!worker) worker = await context.waitForEvent("serviceworker", { timeout: 15000 });
    const extensionId = new URL(worker.url()).host;

    await context.route("https://api.scryfall.com/**", async (route) => {
      const requested = route.request().postDataJSON().identifiers.map((identifier) => identifier.name);
      const data = requested
        .map((name) => library.get(name))
        .filter(Boolean)
        .reverse();
      const notFound = requested.filter((name) => !library.has(name)).map((name) => ({ name }));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ object: "list", data, not_found: notFound }),
      });
    });

    const page = await context.newPage();
    await page.goto(`chrome-extension://${extensionId}/app.html`);
    await page.locator("#decklist").fill(EXAMPLE_DECKLIST);
    await page.locator("#find").click();

    await page.locator("li[data-token='Map']").waitFor();
    assert.equal(await page.locator("#preview").textContent(), EXPECTED_TOKEN_LIST);
    assert.equal(await page.locator("#tokens li").count(), 11);

    const treasure = page.locator("li[data-token='Treasure']");
    await treasure.getByRole("button", { name: "Increase Treasure" }).click();
    await treasure.getByRole("button", { name: "Increase Treasure" }).click();
    await page.locator("li[data-token='Frog Lizard'] input").fill("4");
    await page.locator("li[data-token='Map']").getByRole("button", { name: "Decrease Map" }).click();

    assert.equal(await page.locator("#preview").textContent(), ADJUSTED_LIST);
    await page.getByRole("button", { name: "Copy to clipboard" }).click();
    await page.locator("#status", { hasText: "Copied to clipboard." }).waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), ADJUSTED_LIST);

    await page.screenshot({ path: "/tmp/mtg-token-quantities.png", fullPage: true });
  } finally {
    await context.close();
    await rm(userDataDir, { recursive: true, force: true });
  }
});
