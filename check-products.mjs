import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const root = "http://127.0.0.1:3001";
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto(root, { waitUntil: "domcontentloaded" });
  await page.locator("#supply-chain").waitFor();
  await page.click('nav a[href="/products"]');
  await page.waitForURL(root + "/products");
  await page.waitForSelector("article img");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = "eager";
        return i.decode();
      }),
    );
  });
  assert.equal(
    await page.locator("link[rel=canonical]").getAttribute("href"),
    "https://bjbroiler.com/products",
  );
  const items = await page
    .locator("article")
    .evaluateAll((cards) =>
      cards.map((c) => [
        c.querySelector("h2").textContent,
        c.querySelector("a").href,
        c.querySelector("a").textContent,
      ]),
    );
  assert.equal(items.length, 15);
  for (const [i, [name, href, action]] of items.entries()) {
    const u = new URL(href);
    assert.equal(u.origin + u.pathname, "https://wa.me/6283850964919");
    assert.ok(u.searchParams.get("text").includes(name));
    assert.equal(action, i === 14 ? "Hubungi Sales" : "Tanya Harga");
  }
  for (const width of [1440, 1024, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    const info = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      new Set(
        [...document.querySelectorAll("article")].map((el) => el.offsetLeft),
      ).size,
      [...document.querySelectorAll("article img")].every(
        (i) =>
          Math.abs(i.width / i.height - 4 / 3) < 0.02 && i.naturalWidth > 0,
      ),
    ]);
    console.log(width, info);
    assert.deepEqual(info, [width, width >= 1024 ? 3 : 2, true]);
    if ([390, 1440].includes(width))
      await page.screenshot({
        path: "/private/tmp/catalog" + width + ".png",
        fullPage: true,
      });
  }
  await page.click("#toggle");
  await page.click('nav a[href="/#home"]');
  await page.waitForSelector("#home");
  await page.waitForURL(root + "/");
  await page.click('#produk a[href="/products"]');
  await page.waitForSelector("article h2");
  await page.click("#toggle");
  await page.click('nav a[href="/#kerja-sama"]');
  await page.waitForURL(root + "/");
  await page.waitForFunction(
    () =>
      document.getElementById("kerja-sama")?.getBoundingClientRect().top <
      innerHeight,
  );
  await page.click('#produk a[href="/products"]');
  await page.waitForSelector("article h2");
  await page.click("header .brand");
  await page.waitForSelector("#home");
  assert.deepEqual(errors, []);
  console.log("Navigation, images, canonical and 15 WhatsApp messages OK");
} finally {
  await browser.close();
}
