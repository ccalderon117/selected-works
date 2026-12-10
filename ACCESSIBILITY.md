# Accessibility evaluation

Evaluation date: **December 9, 2026 (America/Chicago)**.

## Scope and target

The complete local pages `index.html`, `accessibility.html` and `resume.html`, their navigation, responsive CSS and five native project screenshots. Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/). This is an engineering target, not a conformance declaration, certification, VPAT or Accessibility Conformance Report. Automated results do not establish full conformance.

The [Revised Section 508 Standards E205.4](https://www.access-board.gov/ict/#E205-content) incorporate WCAG 2.0 A and AA for electronic content. This review considers that content baseline, including markup parsing (WCAG 2.0 4.1.1), which was removed from WCAG 2.2. Section 508 is a federal ICT standard; citing it here does not establish that this personal site has a legal obligation under it or satisfy an agency procurement assessment. The site is not authoring software or a hardware/telecommunications product. No such product requirements were evaluated. The supplied resume PDF requires its own electronic document evaluation; the checks below do not establish PDF conformance. External linked sites are excluded.

## Implementation and source inspection

Completed source review, distinct from hands-on assistive technology testing:

- English language, unique descriptive page titles and viewport metadata; zoom is unrestricted.
- Header, labeled navigation, one main, one footer and one h1 per page; nested section/project headings use h2/h3/h4.
- First link skips to a focusable `main` (`tabindex="-1"`); no positive tabindex, custom widgets, modals, timers or traps introduced by scripts.
- Native links supply names and roles. No custom expanded/pressed state is needed. Mobile navigation stays visible and wraps rather than depending on a menu toggle.
- Underlined content links, project text and captions communicate information independently of color.
- Focus outlines use 3px solid teal with 5px offset; contact links use a light outline on teal. No sticky header obscures focused content.
- Layout uses grid/flex wrapping, `min-width: 0` on figures, relative text units and overflow wrapping. No clipping/overflow suppression hides content.
- Reduced-motion preference disables smooth scrolling; no other motion is introduced. Forced-colors rules preserve focus outlines and button boundaries.
- Larger standalone links have at least 44px height. Inline prose links are assessed using the inline-text exception to WCAG 2.5.8; 44px is an enhanced design goal, not the AA minimum.
- Screenshots have descriptive alternative text when loaded; project narratives carry the substantive information in HTML. Jails and the Rat Map intentionally have no image preview or placeholder.
- No form, video, audio, canvas, map widget, drag interaction, authentication, time limit or live status region exists on the portfolio itself. Related success criteria are not exercised by this implementation; projects linked externally may contain these features.

## Tools, evidence and results

Environment: Linux ARM64; headless Chromium **153.0.8010.12**, axe-core **4.14.1**, Lighthouse **13.8.0**. Testing used local HTTP pages with no browser extensions. Tool packages were installed under `/tmp/portfolio-a11y-tools`, outside the dependency-free website.

| Check / exact method | Recorded result | Limits |
| --- | --- | --- |
| axe-core on both full pages, 1440px and 320px, WCAG 2 A/AA, 2.1 A/AA, 2.2 AA and best-practice tags | 0 violations; 0 incomplete findings on all three HTML pages at both widths | Automated rules only |
| Lighthouse accessibility, mobile preset, all three HTML pages | 100/100 on each HTML page; no failing scored audits | Manual Lighthouse audit prompts remain unverified; score is not conformance |
| Playwright Tab and Shift+Tab | Native link order matched source; skip link moved focus to main; all focused links in viewport with ≥3px outline | Browser-generated key events, not human manual testing |
| Viewports 320, 375, 768, 1280, 1440 CSS px | Document scroll width equaled viewport width for all three HTML pages | Geometry check; actual 400% browser zoom still pending |
| Root font size set to 200% at 1280px | Computed body text 32px; no horizontal overflow | Text enlargement proxy; actual browser zoom and visual loss-of-content review pending |
| WCAG text spacing overrides at 320px | No document horizontal overflow | Human inspection for clipping still needed |
| Pointer target rectangles at 320px | All standalone targets ≥24px wide and high; inline prose links use 2.5.8 exception | Real device touch testing pending |
| Reduced-motion media emulation | Smooth scrolling computed as `auto` | Native behavior; no other animation exists |
| Forced-colors media emulation | Preference activated successfully | Does not verify high-contrast visual usability |
| JavaScript-disabled context | Page heading and all links present | Final site does not load JavaScript; screenshots use native HTML |
| Local console, local HTTP requests, fragment destinations | No errors, failed resources or missing in-page targets | External websites excluded |
| Source inspection with Python HTMLParser | Unique IDs, one h1 per page, nonempty screenshot alternatives, all referenced local files present | Not a full HTML validator or full WCAG 2.0 parsing evaluation |
| Visual review of saved screenshots and supplied project captures | Reviewed desktop/mobile composition and real screenshot content | Not human manual keyboard, screen reader or real-device testing |

Evidence: `qa/evaluation-initial.json` preserves the first completed two-page browser run; `qa/evaluation.json` records the final run. `qa/lighthouse-index.json` and `qa/lighthouse-accessibility.json` and `qa/lighthouse-resume.json` preserve Lighthouse reports and manual audit prompts. `qa/source-checks.json` contains source and palette measurements. Desktop/mobile PNGs record the final layout. The first interrupted test attempts did not produce complete reports; they are not counted as passing.

Contrast measurements use the WCAG sRGB relative-luminance formula on CSS color tokens:

| Combination | Ratio |
| --- | --- |
| Ink / paper | 13.05:1 |
| Muted / paper | 6.20:1 |
| Teal / paper (also paper / teal) | 7.15:1 |
| Muted / screenshot placeholder surface | 5.61:1 |
| Teal / screenshot placeholder surface | 6.46:1 |
| White / teal | 7.80:1 |
| Border / paper | 3.48:1 |
| Border / placeholder surface | 3.14:1 |

Text combinations exceed 4.5:1 and checked borders exceed 3:1. Focus uses teal on paper/surface or paper on teal; contrast follows those same pairs. Colors inside third-party project screenshots are not controls or text rendered by this portfolio; their underlying project sites are outside scope.

## Relevant criteria and verification coverage

This is a coverage map, not a success-criterion conformance report. “Reviewed” means implementation/source review; “automated” means only the checks described above.

| Criteria | Coverage and remaining verification |
| --- | --- |
| 1.1.1 Non-text Content | Five real screenshot alternatives reviewed; Jails and Rat Map use text-only summaries |
| 1.3.1, 1.3.2 relationships / sequence | Semantic headings and landmarks reviewed; axe and accessibility snapshot checked; screen reader reading order pending |
| 1.3.4 Orientation | Responsive CSS imposes no orientation restriction; physical portrait/landscape testing pending |
| 1.4.1, 1.4.3, 1.4.11 color / contrast | Underlines and text labels reviewed; palette ratios computed; actual forced-colors visual testing pending |
| 1.4.4, 1.4.10, 1.4.12 resize / reflow / spacing | Automated geometry checks passed; human zoom and clipping checks pending |
| 2.1.1, 2.1.2 keyboard / no trap | Automated forward/reverse tab sequence passed; hands-on navigation pending |
| 2.4.1, 2.4.2, 2.4.3 bypass / title / focus order | Skip activation and source-order traversal automated; descriptive titles reviewed |
| 2.4.4, 2.4.6 link purpose / headings | Descriptive names and heading hierarchy reviewed; human comprehension and screen reader checks pending |
| 2.4.7, 2.4.11 focus visible / unobscured | Computed outlines and focus bounds automated; human visibility review pending |
| 2.5.8 Target Size (Minimum) | Target rectangles passed; inline text exception identified; physical touch testing pending |
| 3.1.1, 3.2.1 language / focus behavior | `lang="en"` and native links reviewed; no scripted change on focus |
| 4.1.2 Name, Role, Value | Native links and images; axe and semantic snapshot checked; screen reader verification pending |
| WCAG 2.0 4.1.1 Parsing (508 baseline) | Duplicate IDs checked; full markup validation / remaining parsing conditions still require verification |

## Issue log

| Finding | Impact | Change / status | Verification |
| --- | --- | --- | --- |
| No existing portfolio files in the workspace | No implemented site to evaluate | Created the static portfolio and both accessibility documents | Source inspected |
| Legacy screenshot and resume were not supplied | Missing historical comparison and document; a direct download would fail | Added explicit screenshot placeholders and an on-page email request instead of a dead PDF link | No missing referenced assets or failed local requests in completed browser run; historical screenshot now captured; current resume now published with an HTML alternative |
| Initial screenshot enhancement depended on JavaScript and attempted every unsupplied asset | Images unavailable without JavaScript; avoidable failed requests for unsupplied files | Replaced image enhancement with native HTML images for real screenshots and static placeholders for the others; no JS loaded | No-JavaScript content and link checks passed; all referenced files exist; five screenshots have nonempty meaningful alternatives |
| Jail story returned HTTP 403; rat article capture displayed an email signup gate | Captures could not represent those projects accurately | Removed both preview placeholders on request; retained text summaries and public project links | Previews are no longer required; no gate bypass attempted |
| Initial browser test reused the skip-link fragment and sampled focus before scrolling settled | Test harness could falsely report navigation failures | Reset the document between skip/Tab tests and waited for focused links to enter the viewport | Corrected browser sequence passed; a testing-method correction, not a site accessibility defect |

No additional axe-core or Lighthouse accessibility defects were reported by the completed evaluations. The issue log does not invent contrast or keyboard failures to imply remediation took place. Remaining risks are the unperformed human checks, PDF structural limitations and unperformed human checks.

The legacy viewing environment supplied by Cesar was authenticated successfully and captured at 1440 × 1000. The actual screenshot was visually inspected, optimized as WebP and added to the comparison with descriptive alternative text. Only the image is published; the viewing address and credentials are omitted. Older PDFs in the destination repository remain unlinked. The current approved version is described below.

## Current resume evaluation

The latest source is `Cesar_Calderon_UI_UXResume.pdf` (one page). The published copy at `assets/cesar-calderon-resume.pdf` preserves its professional content, including Chicago Public Schools (CPS), Teacher’s Aide, 2018–2021. The source file is preserved locally. Its phone number was removed with actual PDF text redaction, rather than a visual overlay, in keeping with the original brief. Extraction of the published copy confirmed that the phone number is absent. Title, author and `en-US` language metadata were added. A rendered-page review checked the output.

`pdfinfo` reports an **untagged** PDF. Text extraction succeeded, but that is not a reading-order or screen reader pass. PDF tags, reading order, link semantics and assistive technology behavior remain unverified. No PDF/UA or WCAG conformance claim is made. `resume.html` provides a semantic HTML alternative based on the same current content, excluding the phone number. The homepage education description was aligned with the supplied resume’s B.S. in User Experience Design, focus in Development.

## Human manual testing — outstanding

No human manual keyboard, screen reader, browser zoom or mobile touch evaluation has been completed in this session. Automated key events, accessibility snapshots and browser emulation must not be reported as those manual tests.

- [ ] Keyboard only: Tab from address bar, confirm visible skip link, activate it, confirm main receives focus. Tab/Shift+Tab through every link on all three HTML pages; verify meaningful order and no traps. Activate internal, return, email and external links.
- [ ] Visually inspect each focused item while scrolling and at narrow widths; ensure focus is identifiable and not obscured (2.4.7, 2.4.11).
- [ ] Screen reader: NVDA + Firefox or Chrome on Windows; VoiceOver + Safari on macOS/iOS where possible. Verify page titles, landmarks, heading navigation, link list, skip behavior, screenshot alternatives and reading order. Record OS/browser/AT versions and actual findings.
- [ ] Browser zoom: use the browser's actual zoom control to reach 200%; read and operate all three HTML pages without loss of information or functionality (1.4.4). A 200% root-font test is a separate, limited proxy.
- [ ] Reflow: actual 400% zoom on a 1280px-wide desktop viewport and 320 CSS px viewport; no two-dimensional scrolling or obscured content (1.4.10).
- [ ] Apply WCAG text spacing overrides: line height 1.5, paragraph spacing 2em, letter spacing .12em, word spacing .16em; verify no clipped text (1.4.12).
- [ ] Inspect screenshots with the site at desktop and mobile widths; validate alternative text against the final images and check that captions are appropriate (1.1.1).
- [ ] Real touch device: operate standalone targets, check spacing, portrait/landscape, OS text scaling and long email wrapping (2.5.8, 1.3.4).
- [ ] Windows high contrast / forced colors: inspect link visibility and focus. Emulation alone does not verify an actual device configuration.
- [ ] Safari and Firefox cross-browser checks; browser accessibility tree inspection does not replace screen reader testing.
- [ ] Review final resume PDF for tags, title, language, reading order and link semantics; test with a screen reader ; an HTML alternative is now provided at `resume.html`.
- [ ] Review results with disabled users where feasible; record issues and rerun affected checks after fixes.

## Repeatable evaluation checklist

1. Serve the current files locally; record date, revision, browser, OS and tool versions.
2. Run axe-core against both full pages at desktop and mobile widths with WCAG A/AA tags, including WCAG 2.2, and review all `incomplete` findings. Save raw results.
3. Run Lighthouse accessibility on all three HTML pages; inspect individual audits, not only the score. Record manual audit items separately.
4. Check palette contrast numerically: normal text ≥4.5:1; large text ≥3:1; required UI boundaries and focus cues ≥3:1 against adjacent colors.
5. Complete browser interaction checks: skip link, forward/reverse focus order, visible outline, fragments, no local 404s or console errors; no-JavaScript content.
6. Test 320, 375, 768, 1280 and 1440 CSS px layouts, 200% text resizing, reduced motion, forced colors and target geometry. Record exact methods and distinguish emulation from human evaluation.
7. Complete the manual checklist above. Track actual findings, changes, residual risks and retest results.
8. Update this file and the public notes together, keeping unperformed checks outstanding.

## Contact

Report concerns to [calderoncesar117@gmail.com](mailto:calderoncesar117@gmail.com?subject=Portfolio%20accessibility%20concern), ideally with the page, problem and browser/assistive technology used.
