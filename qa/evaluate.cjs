// Development-only checks. The deployed website has no package dependencies.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const axePath = require.resolve(process.env.AXE_MODULE || 'axe-core/axe.min.js');
const base = process.env.PORTFOLIO_URL || 'http://127.0.0.1:8000/';
const output = process.env.REPORT_NAME || 'qa/evaluation.json';
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const report = { evaluationDate: '2026-12-09', browser: await browser.version(), methods: 'Browser automation; not human manual or screen reader testing', pages: [] };
  for (const file of ['index.html', 'accessibility.html', 'resume.html']) {
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    const response = await page.goto(base + file);
    assert.equal(response.status(), 200);
    await page.addScriptTag({ path: axePath });
    const axe = await page.evaluate(async () => {
      const result = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
      return { version: axe.version, violations: result.violations, incomplete: result.incomplete, passes: result.passes.map(p => p.id), inapplicable: result.inapplicable.map(p => p.id) };
    });
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').textContent(), 'Skip to content');
    const skipVisible = await page.locator(':focus').boundingBox();
    assert(skipVisible.y >= 0);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
    await page.goto('about:blank');
    await page.goto(base + file);
    const links = await page.locator('a[href]').evaluateAll(as => as.map(a => ({ text: a.textContent.trim(), href: a.getAttribute('href') })));
    const sequence = [];
    for (let i = 0; i < links.length; i++) {
      await page.keyboard.press('Tab');
      await page.waitForFunction(() => {
        const r = document.activeElement.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight;
      });
      const focus = await page.locator(':focus').evaluate(el => ({ text: el.textContent.trim(), outline: getComputedStyle(el).outlineStyle, width: getComputedStyle(el).outlineWidth, rect: el.getBoundingClientRect().toJSON() }));
      assert.equal(focus.text, links[i].text);
      assert.notEqual(focus.outline, 'none');
      assert(parseFloat(focus.width) >= 3);
      assert(focus.rect.top >= 0 && focus.rect.bottom <= 1000, `Focus out of view: ${focus.text}`);
      sequence.push(focus.text);
    }
    for (let i = links.length - 2; i >= 0; i--) {
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.locator(':focus').textContent().then(x => x.trim()), links[i].text);
    }
    const brokenFragments = await page.locator('a[href^="#"]').evaluateAll(as => as.filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash));
    assert.deepEqual(brokenFragments, []);
    const layouts = [];
    for (const width of [320, 375, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      const dimensions = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
      assert(dimensions.scroll <= dimensions.width, `${file} overflows at ${width}`);
      layouts.push(dimensions);
    }
    await page.setViewportSize({ width: 1280, height: 1000 });
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    const textResize = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth, bodyFont: getComputedStyle(document.body).fontSize }));
    assert(textResize.scroll <= textResize.width);
    assert.equal(textResize.bodyFont, '32px');
    await page.reload();
    await page.setViewportSize({ width: 320, height: 1000 });
    const targets = await page.locator('a[href]').evaluateAll(as => as.map(a => {
      const r = a.getBoundingClientRect();
      return { text: a.textContent.trim(), width: r.width, height: r.height, inlineException: getComputedStyle(a).display === 'inline' };
    }));
    assert(targets.every(t => t.inlineException || (t.width >= 24 && t.height >= 24)));
    await page.addScriptTag({ path: axePath });
    const mobileAxe = await page.evaluate(async () => {
      const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
      return { violations: r.violations, incomplete: r.incomplete, passes: r.passes.map(p => p.id) };
    });
    await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }' });
    const textSpacing = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
    assert(textSpacing.scroll <= textSpacing.width);
    await page.reload();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
    await page.emulateMedia({ forcedColors: 'active' });
    const forcedColors = await page.evaluate(() => matchMedia('(forced-colors: active)').matches);
    await page.emulateMedia({ forcedColors: 'none' });
    // Load offscreen lazy images before capturing a full-page visual record.
    await page.locator('img').evaluateAll(images => images.forEach(img => { img.loading = 'eager'; }));
    await page.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode())));
    await page.evaluate(() => { document.activeElement.blur(); scrollTo({ top: 0, behavior: 'instant' }); });
    await page.screenshot({ path: `qa/${file.replace('.html', '')}-mobile.png`, fullPage: true });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `qa/${file.replace('.html', '')}-desktop.png`, fullPage: true });
    const semantics = await page.locator('body').ariaSnapshot();
    const nojs = await browser.newContext({ javaScriptEnabled: false });
    const plain = await nojs.newPage();
    await plain.goto(base + file);
    assert.equal(await plain.locator('h1').count(), 1);
    assert.equal(await plain.locator('a[href]').count(), links.length);
    await nojs.close();
    report.pages.push({ file, axe, mobileAxe, keyboard: { skipLink: 'passed', forwardAndReverseTabOrder: sequence, visibleFocusAndViewportBounds: 'passed' }, layouts, textResize200Percent: textResize, textSpacing, targets, reducedMotion: 'passed', forcedColorsEmulation: forcedColors, javascriptDisabled: 'content and links present', brokenFragments, consoleAndLocalHttpErrors: errors, semantics });
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report.pages.map(p => ({ file: p.file, violations: p.axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), incomplete: p.axe.incomplete.map(i => i.id), errors: p.consoleAndLocalHttpErrors })), null, 2));
  if (report.pages.some(p => p.axe.violations.length || p.mobileAxe.violations.length || p.consoleAndLocalHttpErrors.length)) process.exitCode = 1;
})().catch(error => { console.error(error); process.exit(1); });
