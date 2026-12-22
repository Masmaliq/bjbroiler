import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const root = process.env.BJB_URL || "http://127.0.0.1:3001";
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
  const contacts = await page
    .locator('a[data-sales-selector],footer a[href^="https://wa.me/"]')
    .evaluateAll((ls) => ls.map((a) => a.href));
  assert.equal(contacts.length, 17);
  assert.equal(await page.locator('footer a[href^="https://wa.me/"]').count(), 0);
  assert.equal(await page.locator("footer").getByText("Berkarya, Menebar Berkah.", { exact: true }).count(), 1);
  for (const i of [0, 16])
    assert.equal(
      contacts[i],
      "https://wa.me/6283850964919?text=" +
        encodeURIComponent(
          "Halo Berkah Jaya Broiler, saya ingin mendapatkan informasi mengenai produk ayam yang tersedia.",
        ),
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
    assert.equal(
      u.searchParams.get("text"),
      "Halo, saya mau tanya harga " + name + ".",
    );
    assert.equal(action, i === 14 ? "Hubungi Sales" : "Tanya Harga");
  }
  for (const trigger of await page.locator("a[data-sales-selector]").all()) {
    const message = new URL(
      await trigger.getAttribute("href"),
    ).searchParams.get("text");
    await trigger.click();
    const dialog = page.locator("dialog[open]");
    await dialog.waitFor();
    const options = await dialog
      .locator("a.sales-option")
      .evaluateAll((items) =>
        items.map((a) => [
          new URL(a.href).pathname,
          new URL(a.href).searchParams.get("text"),
        ]),
      );
    assert.deepEqual(options, [
      ["/6283850964919", message],
      ["/6281321050520", message],
    ]);
    await dialog.getByRole("button", { name: "Tutup pilihan sales" }).click();
    await dialog.waitFor({ state: "hidden" });
  }
  for (const width of [1440, 1280, 1024, 900, 768, 390, 320]) {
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
  await page.click('nav a[href="#kontak"]');
  await page.waitForFunction(
    () =>
      document.querySelector("footer").getBoundingClientRect().top <
      innerHeight,
  );
  assert.equal(page.url(), root + "/products");
  await page.click("#toggle");
  await page.click('nav a[href="/#tentang"]');
  await page.waitForURL(root + "/");
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#tentang").getBoundingClientRect().top - 70,
      ) < 3,
  );
  await page.click('#produk a[href="/products"]');
  await page.waitForSelector("article h2");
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
