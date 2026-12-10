# Cesar Calderon — portfolio

A static editorial portfolio built with semantic HTML and responsive CSS. No framework, build step, runtime dependencies or analytics. No JavaScript is required; `script.js` is a reserved, commented file and is not loaded.

## Preview

From this directory run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit <http://127.0.0.1:8000/>. Stop the server with Ctrl+C.

## Content and images

Edit project text, links and image descriptions directly in `index.html`. Colors, spacing, typography and layout tokens are at the top of `styles.css`.

Actual public-site captures, when available, live in `assets/images/`; provenance is recorded in `qa/project-captures.json`. They illustrate current published work, not historical launch states. The legacy BGA screenshot was captured from the viewing environment supplied by Cesar. Its address and credentials are not published. A visible text placeholder remains for every unsupplied asset.

To replace a screenshot:

1. Place an optimized real screenshot in `assets/images/`, preferably WebP.
2. Replace the corresponding `.image-placeholder` div with a native `<img class="project-image" src="assets/images/your-file.webp" width="1440" height="1000" loading="lazy" decoding="async" alt="Meaningful description">`. Set width and height to the actual image dimensions. Existing screenshots provide working examples.
3. Review the suggested `data-alt` description on the placeholder against the actual image and use an appropriate `alt` attribute. Describe relevant content rather than writing “image of.”
4. Verify captions, readability and layout again. Project information remains in text and does not rely on reading screenshots. Do not add a reference until the local file exists.

The project summaries, screenshots, captions and navigation all work without JavaScript. Missing assets remain labeled text placeholders.

## Resume

Existing resume PDFs in the destination repository are retained but are not newly linked or audited by this version. Place the approved resume for this portfolio at `assets/cesar-calderon-resume.pdf`. Replace the current resume section's availability message with a descriptive download link, including the file type (PDF). Header and hero resume links already point to this section. Check PDF tagging, reading order, document title, language, links and text extraction; offer an HTML equivalent. The repository deliberately does not invent a resume PDF or link to a missing download. Do not publish a personal phone number.

## GitHub Pages

Push these files to your own GitHub repository. In Settings → Pages choose **Deploy from a branch**, select the desired branch and **/(root)**, and save. All local assets and page links use relative paths so repository-subdirectory deployments work. No server logic or build is required. If using a curated deployment action instead, upload only `index.html`, `accessibility.html`, `styles.css`, `script.js` and `assets/`.

Before publication, review the copy, screenshots and resume, run the accessibility checks, and update the evaluation date in both accessibility documents. The rat map article URL was verified from the published Illinois Answers article; supplied project links are identified in the capture report, including any failed capture. External sites are outside this portfolio's accessibility audit.

## Accessibility and QA

See [ACCESSIBILITY.md](ACCESSIBILITY.md) for scope, results, remediation and the human verification checklist. The footer links to `accessibility.html` for a concise public account.

Development tools are optional and stay outside the website. `qa/evaluate.cjs` uses Playwright and axe-core; `qa/capture-projects.cjs` captures actual public project sites. `qa/run-checks.cjs` starts a temporary local server, runs evaluations, and shuts it down. Install tools in a temporary directory, not as portfolio dependencies:

```sh
npm install --prefix /tmp/portfolio-a11y-tools playwright axe-core lighthouse
PLAYWRIGHT_MODULE=/tmp/portfolio-a11y-tools/node_modules/playwright \
AXE_MODULE=/tmp/portfolio-a11y-tools/node_modules/axe-core/axe.min.js \
CHROME_PATH=/path/to/chrome \
LIGHTHOUSE_CLI=/tmp/portfolio-a11y-tools/node_modules/lighthouse/cli/index.js \
node qa/run-checks.cjs
```

Install a compatible browser separately if needed. To evaluate an already running server, run `qa/evaluate.cjs` directly; `PORTFOLIO_URL` can override its default local address. `REPORT_NAME` can preserve a separate run. The script returns failure for detected axe violations, browser assertions or local HTTP/console errors. Browser checks are automated interaction tests, not completed human manual tests or screen reader testing.

Run Lighthouse for each HTML page using the installed CLI, `--only-categories=accessibility --output=json --output-path=qa/lighthouse-index.json`, an explicit `CHROME_PATH`, and the local page URL. Preserve report versions and flags when comparing results. Keep `qa/` out of a curated production upload if only the public site is needed.
