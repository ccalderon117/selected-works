// Development only. Requires Playwright installed outside the static site.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const path = require('node:path');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const projects = [
    ['illinois-answers-after', 'https://illinoisanswers.org/'],
    ['chicago-budget', 'https://chicagobudget.bettergov.org/2027/'],
    ['inside-illinois-jails', 'https://projects.illinoisanswers.org/illinois-jail-records-reveal-unusual-events/'],
    ['chicago-rat-explorer', 'https://illinoisanswers.org/2023/08/31/chicago-rat-complaints-map/'],
  ];
  const results = [];
  for (const [name, url] of projects) {
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(2500);
      if (!response.ok()) throw new Error(`HTTP ${response.status()}`);
      await page.screenshot({ path: path.join('assets/images', `${name}.png`) });
      results.push({ name, url: page.url(), status: response.status(), title: await page.title() });
      if (name === 'chicago-budget') {
        const departments = await page.locator('a[href]').evaluateAll(links => [...new Set(links.map(a => a.href))].filter(h => new URL(h).origin === location.origin && new URL(h).pathname.startsWith('/2027/') && new URL(h).pathname !== location.pathname).slice(0, 2));
        for (const [i, department] of departments.entries()) {
          const r = await page.goto(department, { waitUntil: 'domcontentloaded' });
          await page.waitForTimeout(1500);
          if (!r || !r.ok()) continue;
          await page.screenshot({ path: `assets/images/chicago-budget-department-${i + 1}.png` });
          results.push({ name: `chicago-budget-department-${i + 1}`, url: page.url(), status: r.status(), title: await page.title() });
        }
      }
    } catch (e) { results.push({ name, url, error: e.message }); }
  }
  fs.writeFileSync('qa/project-captures.json', JSON.stringify(results, null, 2) + '\n');
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})();
