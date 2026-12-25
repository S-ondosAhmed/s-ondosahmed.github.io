require("fs").mkdirSync("qa/screens", { recursive: true });
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const axe = require("axe-core");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(6000);
    const home = process.env.TEST_URL || "http://localhost:3000";
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    async function visit(path) {
      await p.goto(home + path, { waitUntil: "networkidle" });
      await p.addScriptTag({ content: axe.source });
      const issues = await p.evaluate(async () =>
        (
          await window.axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [v.id, v.nodes[0].target]),
      );
      console.log(path, issues);
      assert.deepEqual(issues, []);
    }
    await visit("/");
    console.log(
      "Mobile section positions",
      await p.evaluate(() =>
        ["#work", "#experience"].map(
          (s) => document.querySelector(s).offsetTop,
        ),
      ),
    );
    await p.locator(".scope button").first().tap();
    assert.match(await p.locator(".amp p").textContent(), /Input/);
    await p.locator(".reset").tap();
    await p.getByRole("slider").first().press("End");
    await p.locator(".amp").screenshot({ path: "qa/screens/clipping.png" });
    await p.locator(".toggle").tap();
    await p.getByRole("link", { name: "Experience", exact: true }).tap();
    await p.waitForURL("**/#experience");
    await visit("/projects");
    for (const button of await p.locator(".filters button").all()) {
      await button.tap();
      const label = await button.textContent();
      const results = await p.locator(".project small").allTextContents();
      assert(
        results.length > 0 &&
          results.every((c) => label === "All" || c === label),
      );
    }
    await visit("/about");
    for (const slug of await p.request
      .get(home + "/sitemap.xml")
      .then(async (r) =>
        Array.from(
          (await r.text()).matchAll(/<loc>[^<]*?(\/projects\/[^<]+)<\/loc>/g),
          (m) => m[1],
        ),
      ))
      await visit(slug);
    assert.deepEqual(errors, []);
    console.log("Touch and mobile accessibility checks passed");
  } finally {
    await browser.close();
  }
})();
