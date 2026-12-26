const { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1360, height: 1050 },
      reducedMotion: "reduce",
    });
    await page.goto(process.env.TEST_URL || "http://localhost:3000", {
      waitUntil: "networkidle",
    });
    await page
      .getByRole("heading", { name: "Sondos Ahmed", exact: true })
      .waitFor();
    const height = await page.locator("#work").evaluate((el) => el.offsetTop);
    await page.screenshot({
      path: "public/portfolio-preview.jpg",
      quality: 90,
      clip: { x: 0, y: 0, width: 1360, height },
    });
  } finally {
    await browser.close();
  }
})();
