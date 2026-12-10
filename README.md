# Cesar Calderon — portfolio

A static editorial portfolio built with semantic HTML and responsive CSS. No framework, build step, runtime dependencies or analytics. No JavaScript is required; `script.js` is a reserved, commented file and is not loaded.

## Preview

From this directory run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit <http://127.0.0.1:8000/>. Stop the server with Ctrl+C.

## Content and images

Edit project text, links and image descriptions directly in `index.html`. Colors, spacing, typography and layout tokens are at the top of `styles.css`.

Actual public-site captures, when available, live in `assets/images/`; provenance is recorded in `qa/project-captures.json`. They illustrate current published work, not historical launch states. The legacy BGA screenshot was captured from the viewing environment supplied by Cesar. Its address and credentials are not published. Jails and the Rat Map are intentionally presented as text-only project summaries with live links; no preview assets are required.

To replace a screenshot:

1. Place an optimized real screenshot in `assets/images/`, preferably WebP.
2. Add or replace a native `<img class="project-image" src="assets/images/your-file.webp" width="1440" height="1000" loading="lazy" decoding="async" alt="Meaningful description">`. Set width and height to the actual image dimensions. Existing screenshots provide working examples.
3. Review the actual image and use a meaningful `alt` attribute. Describe relevant content rather than writing “image of.”
4. Verify captions, readability and layout again. Project information remains in text and does not rely on reading screenshots. Do not add a reference until the local file exists.

The project summaries, screenshots, captions and navigation all work without JavaScript. Jails and the Rat Map have no image previews.

## Resume

The current download is `assets/cesar-calderon-resume.pdf`, prepared from the latest supplied `Cesar_Calderon_UI_UXResume.pdf`. The source original is preserved locally. The public copy removes the personal phone number in accordance with the original brief and adds document title, author and English language metadata. Other resume content is retained, including the updated Chicago Public Schools Teacher’s Aide experience (2018–2021).

`resume.html` provides a semantic HTML version alongside the one-page PDF. The header and hero resume links lead to the section offering both formats. The PDF is untagged; searchable text and metadata do not establish PDF accessibility. Screen reader and PDF reading-order review remain outstanding. Older PDFs already present in the destination repository remain unlinked by this version.

To update the resume, replace the public PDF and update `resume.html` from the same approved version. Review personal contact information, tags, title, language, reading order and links before publishing.

## GitHub Pages

Push these files to your own GitHub repository. In Settings → Pages choose **Deploy from a branch**, select the desired branch and **/(root)**, and save. All local assets and page links use relative paths so repository-subdirectory deployments work. No server logic or build is required. If using a curated deployment action instead, upload only `index.html`, `accessibility.html`, `resume.html`, `styles.css`, `script.js` and `assets/`.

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
