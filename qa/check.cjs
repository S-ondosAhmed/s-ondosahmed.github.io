require("fs").mkdirSync("qa/screens", { recursive: true });
const { chromium } = require("playwright-core"),
  axe = require("axe-core"),
  assert = require("assert");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  });
  try {
    const p = await b.newPage({
      reducedMotion: "reduce",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const home = process.env.TEST_URL || "http://localhost:3000";
    const visit = async (path) => {
      const res = await p.goto(home + path);
      assert.equal(res.status(), path === "/missing" ? 404 : 200);
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
    };
    await visit("/projects");
    const links = await p
      .locator("a.project")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    assert.equal(links.length, 12);
    for (const path of ["/", "/projects", "/about", "/overview", ...links, "/missing"]) {
      await visit(path);
      for (const width of [1440, 320, 375, 390, 430, 768, 1024, 1280, 1920]) {
        await p.setViewportSize({ width, height: 900 });
        const dw = await p.evaluate(() => document.documentElement.scrollWidth);
        assert(dw <= width, "Overflow at " + path + " " + width);
        if (width === 1440 || width === 390)
          await p.screenshot({
            path:
              "qa/screens/" +
              (path.split("/").pop() || "home") +
              width +
              ".png",
            fullPage: true,
          });
      }
      await p.addScriptTag({ content: axe.source });
      let issues = await p.evaluate(async () =>
        (
          await window.axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]),
      );
      console.log(path, JSON.stringify(issues));
      assert.equal(issues.length, 0);
    }
    await p.setViewportSize({ width: 375, height: 810 });
    await visit("/");
    await p.waitForSelector(".toggle");
    await p.locator(".toggle").press("Enter");
    await p.keyboard.press("Tab");
    await p.keyboard.press("Escape");
    assert(await p.locator("nav").isHidden());
    await p.locator("input").first().press("End");
    assert((await p.locator(".amp p").textContent()).includes("Clipping"));
    await p.getByRole("checkbox").uncheck();
    assert(
      (await p.locator(".scope svg").getAttribute("aria-label")).includes(
        "3.00 volts",
      ),
    );
    await p.locator(".reset").click();
    assert(await p.getByRole("checkbox").isChecked());
    assert.equal(await p.locator("input").first().inputValue(), "0.5");
    await p.locator(".chip-keys button").last().click();
    assert.equal(await p.locator(".chip").getAttribute("data-layer"),"2");
    assert.equal(await p.locator(".certificate").count(),6);
    await p.locator(".certificate").first().click();
    await p.locator("dialog[open]").waitFor();
    for (let i=0;i<6;i++) {
      await p.locator("dialog img").evaluate(img=>img.decode());
      await p.keyboard.press("ArrowRight");
    }
    await p.keyboard.press("Escape");
    assert(await p.locator("dialog").isHidden());
    await p.locator(".copy").click();
    assert.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      "sondosahmed1424@gmail.com",
    );
    const dl = p.waitForEvent("download");
    await p.locator(".actions a[download]").click();
    await (await dl).saveAs("qa/screens/verified.pdf");
    await p.locator(".toggle").click();
    await p.locator("nav a").first().click();
    await p.waitForURL("**/projects");
    await p.getByRole("button", { name: "Electronics", exact: true }).click();
    await p.waitForFunction(
      () => document.querySelectorAll(".project").length === 2,
    );
    await p.locator("a.project").first().click();
    await p.waitForURL("**/analog-ic");
    await p.locator(".paging a").last().click();
    await p.waitForURL("**/audio-amplifier");
    await p.goBack();
    await p.goBack();
    await p.waitForURL("**/projects?category=electronics");
    await p.waitForSelector(
      '.filters [aria-pressed="true"]:text("Electronics")',
    );
    await p.reload();
    await p.waitForFunction(
      () => document.querySelectorAll(".project").length === 2,
    );
    await p.getByRole("button", { name: "Digital Design" }).click();
    await p.locator(".project").first().click();
    await p.waitForURL("**/soda-controller");
    const credit = p.getByRole("button", { name: "+2 credits" });
    await credit.click();
    await credit.click();
    assert(
      (await p.locator(".transaction p").innerText()).includes("Change 1"),
    );
    await p.getByRole("button", { name: "Reset" }).click();
    assert((await p.locator(".transaction p").innerText()).includes("Idle"));
    await p.getByRole("button", { name: "+1 credit" }).click();
    await credit.click();
    assert(
      (await p.locator(".transaction p").innerText()).includes("Dispense"),
    );
    await p.goBack();
    await p.waitForURL("**/projects?category=digital-design");
    await p.waitForFunction(
      () => document.querySelectorAll(".project").length === 1,
    );
    for (const path of links) {
      const r = await p.request.get(
        home + path.replace("/projects/", "/social/"),
      );
      assert(r.ok() && r.headers()["content-type"].includes("image/png"));
    }
    assert(
      require("fs")
        .readFileSync("public/Sondos-Ahmed-CV.pdf")
        .equals(require("fs").readFileSync("qa/screens/verified.pdf")),
    );
    await visit("/projects/analog-ic#note");
    await p.getByRole("slider").first().press("Home");
    assert.match(await p.locator(".experiment").innerText(), /Cutoff/);
    await p.locator(".parts button").last().click();
    assert.equal(await p.locator(".ota-view").getAttribute("data-part"), "2");
    await visit("/projects/radar#note");
    await p.getByRole("slider").first().press("End");
    assert.match(await p.locator(".experiment").innerText(), /3.00 m/);
    await visit("/projects");
    assert.equal(await p.locator(".note-link").count(), 12);
    await p.locator(".note-link").first().click();
    await p.waitForURL("**/analog-ic#note");
    assert.deepEqual(errors, []);
    console.log("interaction checks passed");
  } finally {
    await b.close();
  }
})();
