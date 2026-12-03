# Portfolio Review: Design & Content Improvement Plan

Reviewed live at `https://htnick.github.io/Portfolio/` on 2026-09-14 by loading every page (desktop 1400px and mobile 390px viewports) and diffing the rendered HTML/screenshots. No changes were made to the site — this is a findings + recommendations doc to hand to Claude Code for implementation. Items are grouped by type and roughly ordered by effort-to-impact within each group.

---

## 1. Bugs to fix first (small, concrete, no design judgment required)

- **Missing space before a link on the About page.** The closing sentence renders as "You can find some of that at@astro.htn." with no space between "at" and the `@astro.htn` Instagram link. This is the known Astro whitespace-collapse issue (text and an `<a>` tag split across a source-code newline collapse to zero space). Fix in `src/pages/about.astro` by putting the text and the `<a>` on the same source line, or inserting an explicit space/`&nbsp;` before the tag.
- **Typo: "Data Aquisition" → "Data Acquisition".** Appears in the project title itself (`src/content/projects/daq.md` frontmatter `title`), so it shows up on the homepage card (if featured), the Projects index card, the project detail page `<h1>`, and the `<title>` tag. Fix the frontmatter once; it propagates everywhere the title is referenced.
- **GRACE-FO project still shows a photo placeholder**, not a real image. It's the only project card/page still showing the dashed placeholder box ("PHOTO: GRACE-FO Inter-Satellite Range & Visibility Analysis, 1600×1000") while every other project (10 of 11) has a real photo or render. Since this project is MATLAB-based orbital-mechanics analysis, a generated plot works as well as a photo here — see section 4.

## 2. Accessibility: low-contrast accent text

The small uppercase "eyebrow" labels — status tags like `SHT 01 / IN PROGRESS`, section labels like `// AEROSPACE ENGINEERING, CU BOULDER`, and `FIG. 0x` captions — are set in the accent orange (`--redline`, roughly `#ff6a1a`) on the light cream card background (`#fdf6ec`-ish). Sampling actual rendered pixels gives a contrast ratio of about **2.7:1**, well under the WCAG AA minimum of 4.5:1 for normal text (or 3:1 even at the "large text" threshold, which this text doesn't meet either since it's small). This repeats on every page since it's a shared component style.

Fix options, in order of how much the current look is preserved:
- Darken `--redline` slightly when used for small text specifically (a `--redline-text` variant with more contrast against `--paper`/`--panel-tint`), keeping the brighter orange for buttons/larger elements where contrast is less marginal.
- Increase the font-weight and letter-spacing already in use (helps perceived contrast somewhat, but doesn't fix the ratio on its own — pair with a color adjustment).
- Check this same pairing wherever `--redline` text sits directly on `--panel-tint` / `--panel-tint-cool` bands too, since those are slightly different backgrounds from `--paper`.

## 3. Visual/design polish

- **Uneven whitespace in project grid cards.** On the Projects index, cards with short descriptions (e.g. "Allsky Camera," "Rokinon 135mm Astrophotography Rig") leave a large gap between the description and the tag pills at the bottom, while cards with longer descriptions (e.g. "Modeling the Heating and Cooling of Buildings," "GRACE-FO...") have the tags sitting right up against the text. The grid currently doesn't look aligned as a result. Fix: give each card a flex column layout with `justify-content: space-between` (or push the tag row down with `margin-top: auto`) so every card's tag row sits flush with the card's bottom edge regardless of description length.
- **Homepage showcase leads with 2 of 3 "in progress" projects.** "Injector Plate Design & Topology Optimization" and "Regeneratively Cooled Liquid Rocket Engine" both show an `IN PROGRESS` status badge; only the Rokinon rig is `COMPLETE`. That's a reasonable choice if the intent is "here's what I'm actively building," but it's worth being deliberate about — a recruiter skimming for 10 seconds sees mostly unfinished work up top. Either swap in a second complete project, or add a short framing line above the showcase (e.g. "What I'm building right now, plus one favorite from last year") so the in-progress framing reads as intentional rather than incomplete.
- **Astrophotography gallery has no per-image captions or metadata.** The 30-image grid at the bottom of the astrophotography page is just a bare grid with "40 photos. Click one to view it larger or download it." Astro/astronomy audiences typically expect at least the target name, capture date, and total integration time per image (you already have this kind of detail in the page's prose sections). Even a lightweight caption on hover/click, sourced from the same data used elsewhere on the page, would add real value without much new writing.
- **Dark "gallery" theme is currently unique to the astrophotography page.** This reads as a deliberate, effective choice (it's why that page feels different from the "blueprint" engineering pages) — flagging it here only so it isn't "fixed" by accident. If a sitewide dark mode is ever wanted, it should be a toggle, not a replacement, since the light blueprint theme is part of the engineering-page identity.

## 4. Content depth

- **Project write-ups vary a lot in depth**, and not proportionally to project complexity: the Regeneratively Cooled Engine page runs roughly 4,400 words (including an embedded Python trade-study script), the Rokinon rig write-up is about 770 words, and the Injector Plate page is about 640 words — even though Injector Plate is one of the two active SRL projects. Consider a consistent section template applied to every project page, something like: **Problem/Constraint → Approach → Iteration (including what didn't work) → Results (with numbers) → What's next**. This doesn't mean padding every page to 4,000 words; it means the shorter pages currently read as summaries next to the regen-engine page's depth, and a reader bouncing between projects will notice.
- **Few projects state a quantified outcome.** The Rokinon page has a clear "Outcome" section; most others end without one. Where there's a real number to give (mass reduction %, thrust achieved vs. target, focus resolution in microns, cost, hours saved, accuracy vs. ground truth), put it in a short "Results" callout near the top or bottom of each page — it's the fastest thing a technical reader or recruiter will look for.
- **Injector Plate Design & Topology Optimization has only one real image** (reused for both the card thumbnail and the hero), despite being an active, currently-most-featured project. CAD screenshots of design iterations, a topology-optimization convergence plot, or WIP print photos would round this out and match the visual depth of the finished projects.
- **GRACE-FO would benefit from a generated visualization instead of a placeholder** — you already compute range/range-rate and visibility from real JPL orbit data for this project, so a range-vs-time plot or a ground-track map (similar in spirit to the plot already embedded on the Heating & Cooling project) is a natural, low-effort real image rather than needing a photo.
- **Consider video for the most visually compelling work.** A liquid-engine hot-fire test, a 3D print timelapse, or an astrophotography imaging-session timelapse would be strong, differentiated content for this specific portfolio (propulsion + astrophotography) if that footage exists — this is a "nice to have," not a gap, but worth raising since static CAD renders undersell hands-on build/test work.
- **The Regeneratively Cooled Engine page is long enough (4,400+ words with an embedded code block) that it could use an in-page table of contents** or sticky section nav, so a reader can jump to "Trade Study," "Cooling Analysis," etc. instead of scrolling through the whole thing linearly.

## 5. Missing standard portfolio elements

- **No downloadable resume/CV anywhere on the site.** For a student portfolio aimed at recruiters/reviewers, a "Download Resume" button (nav or footer, alongside Email/LinkedIn) is close to expected. Worth adding even if the site is meant to supplement rather than replace a resume.
- **No GitHub link**, only Instagram and LinkedIn. If there's a repo for any of the Python/MATLAB tooling (the RocketCEA performance toolset, the GRACE-FO analysis pipeline, the heating/cooling ODE model), linking it adds credibility beyond the STL downloads already offered on some project pages.
- **No meta description or Open Graph tags on any page** — `<meta name="description">`, `og:title`, `og:description`, `og:image`, and a Twitter/X card are all absent site-wide. Practically, this means sharing a link to the site (or any project) in an email, Slack, or LinkedIn message currently shows no preview text or image, just a bare title. This is a quick, high-leverage fix: add a `<Seo>`-style partial to the shared layout that takes a per-page title/description/image and is called from every page (home, about, projects index, each project page, astrophotography).
- **No `robots.txt` or `sitemap.xml`.** Minor for a small personal site, but both are one-line additions (Astro has an official `@astrojs/sitemap` integration) and cost nothing to add.

## 6. Optional / stretch ideas

- A simple tag-based filter on the Projects index now that there are 10+ projects (propulsion, astrophotography, structures/thermal, orbital mechanics all currently mixed in one grid).
- A short "recommendations" or quote strip if there are professor/team-lead endorsements worth surfacing (LinkedIn recommendations are a natural source).
- A lightweight skills view beyond the flat tool pills — e.g. grouping by category (Design/CAD, Analysis/Simulation, Manufacturing, Software) or indicating depth of experience, if that's useful for how this site gets used.

---

## Suggested order of operations for Claude Code

1. Fix the three items in section 1 (bugs) — fast, unambiguous, no design judgment needed.
2. Add per-page `<meta name="description">` / Open Graph tags (section 5) — high leverage, low effort, touches the shared layout once.
3. Fix the card tag-alignment issue and the accent-text contrast issue (sections 2–3) — both are CSS-only changes to shared styles.
4. Add a resume download link and (if available) a GitHub link to the nav/footer.
5. Tackle content depth project-by-project (section 4) as time allows, starting with Injector Plate and GRACE-FO since those are the thinnest relative to their prominence on the homepage.
