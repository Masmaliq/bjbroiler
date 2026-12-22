import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (err) => console.log(err.message));
  for (const width of [1440, 1280, 1024, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("http://127.0.0.1:3001/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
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
        assert.equal(page.url(), "http://127.0.0.1:3001/");
        await page.locator("#" + id).waitFor();
        assert.ok(
          await page
            .locator("#" + id)
            .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
        );
      }
      await page.click(".hero .outline-btn");
      assert.equal(page.url(), "http://127.0.0.1:3001/");
      assert.ok(
        await page
          .locator("#kerja-sama")
          .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
      );
      await page.locator("footer .brand").click();
      assert.equal(page.url(), "http://127.0.0.1:3001/");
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
    .locator('a[href*="wa.me/"][href*="?text="]')
    .evaluateAll((items) => items.map((a) => a.href));
  assert.equal(links.length, 7);
  assert.deepEqual(
    await page
      .locator('footer a[href^="https://wa.me/"],footer a[href^="mailto:"]')
      .evaluateAll((items) => items.map((a) => a.href)),
    [
      "https://wa.me/6283850964919",
      "https://wa.me/6281321050520",
      "mailto:adm@bjbroiler.com",
    ],
  );
  for (const [i, link] of links.entries()) {
    const u = new URL(link);
    assert.equal(u.origin + u.pathname, "https://wa.me/6283850964919");
    const product = ["Ayam Hidup", "Ayam Potong", "Produk Olahan"][i - 2];
    assert.equal(
      u.searchParams.get("text"),
      "Halo Berkah Jaya Broiler, " +
        (product
          ? "saya ingin mengetahui harga dan ketersediaan " + product + "."
          : i === 5
            ? "saya tertarik untuk menjalin kerja sama bisnis. Mohon informasi lebih lanjut."
            : "saya ingin mendapatkan informasi mengenai produk ayam yang tersedia."),
    );
  }
  console.log("9 WhatsApp links and email OK");
} finally {
  await browser.close();
}
