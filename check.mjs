import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const root = process.env.BJB_URL || "http://127.0.0.1:3001";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  for (const width of [1440, 1280, 1024, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(root + "/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => document.querySelector("#cara-pemesanan"));
    await page.evaluate(() =>
      Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      ),
    );
    const layout = await page.evaluate(() => {
      const circle = document
        .querySelector(".inset-photo")
        .getBoundingClientRect();
      const cols = (sel) =>
        new Set(
          [...document.querySelectorAll(sel)].map(
            (i) => i.getBoundingClientRect().left,
          ),
        ).size;
      return [
        Math.abs(circle.width - circle.height) < 1 &&
          circle.left >= 0 &&
          circle.right <= innerWidth,
        cols("#supply-chain li"),
        cols("#cara-pemesanan li"),
        document.querySelectorAll("iframe,details,main aside").length,
        document.querySelectorAll(
          "#supply-chain + #cara-pemesanan + #kerja-sama",
        ).length,
        document.querySelectorAll("header .contact svg").length,
        document.querySelectorAll("nav svg").length,
      ];
    });
    assert.deepEqual(layout, [
      true,
      width > 960 ? 5 : 1,
      width > 960 ? 4 : 1,
      0,
      1,
      1,
      5,
    ]);
    assert.equal(
      await page.locator("#supply-chain .label").textContent(),
      "Alur Pasokan",
    );
    assert.equal(
      await page.locator("#produk h3").last().textContent(),
      "Fillet & Parting",
    );
    const details = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.querySelector("h1").offsetHeight /
        parseFloat(getComputedStyle(document.querySelector("h1")).lineHeight),
      new Set(
        [...document.querySelectorAll("article")].map((a) => a.offsetLeft),
      ).size,
    ]);
    console.log(width, details);
    assert.equal(details[0], width);
    assert.equal(details[2], width >= 1024 ? 3 : width >= 768 ? 2 : 1);
    if ([1440, 390, 768].includes(width)) {
      for (const id of ["tentang", "kerja-sama", "kontak", "home"]) {
        if (width <= 1000) await page.click("#toggle");
        await page.click('nav a[href="#' + id + '"]');
        assert.equal(page.url(), root + "/");
        await page.locator("#" + id).waitFor();
        assert.ok(
          await page
            .locator("#" + id)
            .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
        );
      }
      await page.click(".hero .outline-btn");
      assert.equal(page.url(), root + "/");
      assert.ok(
        await page
          .locator("#kerja-sama")
          .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
      );
      await page.locator("footer .brand").click();
      assert.equal(page.url(), root + "/");
      assert.equal(await page.evaluate(() => scrollY), 0);
      await page.waitForFunction(() =>
        [...document.images].every((i) => i.naturalWidth > 0),
      );
      await page.screenshot({
        path: "/private/tmp/bjb" + width + ".png",
        fullPage: true,
      });
    }
  }
  const links = await page
    .locator("a[data-sales-selector]")
    .evaluateAll((items) => items.map((a) => a.href));
  assert.equal(links.length, 7);
  assert.deepEqual(
    await page
      .locator('footer a[href^="https://wa.me/"],footer a[href^="mailto:"]')
      .evaluateAll((items) => items.map((a) => a.href)),
    ["mailto:adm@bjbroiler.com"],
  );
  assert.equal(await page.locator("footer").getByText("Berkarya, Menebar Berkah.", { exact: true }).count(), 1);
  assert.equal(await page.locator("footer").getByText("Sales", { exact: true }).count(), 0);
  for (const [i, link] of links.entries()) {
    const u = new URL(link);
    assert.equal(u.origin + u.pathname, "https://wa.me/6283850964919");
    const product = ["Ayam Hidup", "Ayam Potong", "Fillet & Parting"][i - 2];
    assert.equal(
      u.searchParams.get("text"),
      product
        ? "Halo, saya mau tanya harga " + product + "."
        : "Halo Berkah Jaya Broiler, " +
            (i === 5
              ? "saya tertarik untuk menjalin kerja sama bisnis. Mohon informasi lebih lanjut."
              : "saya ingin mendapatkan informasi mengenai produk ayam yang tersedia."),
    );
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
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
  }
  assert.deepEqual(errors, []);
  console.log("7 sales selectors, footer tagline and email OK");
} finally {
  await browser.close();
}
