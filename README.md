# Sondos Ahmed · Engineering portfolio

[Portfolio](https://s-ondosahmed.github.io/) · [Projects](https://s-ondosahmed.github.io/projects/)

![Homepage including the interactive chip](public/portfolio-preview.jpg)

A statically generated Next.js App Router portfolio with strict TypeScript, Tailwind CSS v4, local fonts via next/font, Lucide, Motion and original SVG figures. No server secrets, CMS, analytics, external font calls or database are required.

## Local development

Use Node.js 24 LTS with npm. Run the following commands in the directory containing package.json.

```sh
npm ci
node scripts/thumbs.mjs
npm run dev
```

Open http://localhost:3000. For a production check, stop the dev server first and run

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## GitHub Pages

Push changes to source to run type checks, lint, production tests and the static export. The workflow stages a release branch named release-RUN_ID based on main. Review its diff, then fast-forward main to the release from an authenticated checkout. GitHub Pages serves main from its root. Never commit private coursework or credentials to a public branch.

To refresh the repository banner, run `node qa/banner.cjs` with the production server running at localhost:3000 before exporting. The public folder includes both the banner and the release README, so each export preserves them.

### Releasing and rolling back

CI compiles cv/main.tex with pdfLaTeX and checks for two pages. It generates the QR code with qrencode, builds certificate thumbnails with Sharp and checks the static output with qa/export.cjs. Edit the LaTeX source when updating the CV. Never upload a private alternative. The release branch contains the validated export. The matching review branch carries screenshots separately.

```sh
git fetch origin
git diff --stat origin/main origin/release-RUN_ID
git push origin refs/remotes/origin/release-RUN_ID:refs/heads/main
```

Replace RUN_ID with the successful workflow run number in its URL. Use a normal fast-forward push. Rebuild if main changed. For rollback, revert the published commit on a clean main checkout and push normally. Check the live verification action and compare the version with the intended source commit.

For local export run `npm ci`, `node scripts/thumbs.mjs` and `npm run pages`. Serve out with Python on port 3000. Run `TEST_URL=http://localhost:3000 CHROME_PATH=/usr/bin/google-chrome node qa/export.cjs`. The committed PDF and QR are available for local development.

## Optional Vercel deployment

1. Put only this portfolio folder in a Git repository. Exclude private CVs, attachments, design drafts and test screenshots. The public folder is served verbatim.
2. Import the repository into Vercel. If using a monorepo, choose the directory containing this package.json as the project root. Select Next.js, Node.js 24 and the default build and output settings.
3. Set SITE_URL to the final HTTPS origin without a trailing slash when using a custom domain. Otherwise the build uses VERCEL_PROJECT_PRODUCTION_URL when available. Local builds default to http://localhost:3000. Rebuild after changing the origin.
4. Deploy a preview. Check the social image, sitemap.xml, robots.txt, the download link, mail link and LinkedIn. Clipboard support requires HTTPS or localhost. Confirm the owner is comfortable publishing the email address, CGPA and original CV content before promoting the preview.
5. Promote the verified preview to production. For another host, set SITE_URL before building and serve with npm start behind HTTPS.

## Editing

- app/content.ts holds all projects, categories, credentials, experience, education, interests and contact data. Use stable unique slugs. The first four projects are featured. The detail routes and sitemap follow this list. Update the project count in app/projects/page.tsx if adding work.
- Each project has a technical lesson and two related slugs. Keep these references valid when renaming pages. Filter links use the category in lowercase with hyphens, e.g. /projects?category=digital-design.
- public/figures contains one editable SVG per project, named by slug. app/art.tsx renders them and contains a separate illustrative OTA schematic. These are conceptual drawings. app/examples.tsx and app/transaction.tsx contain labeled mockups and a sample vending state model. None are original lab evidence.
- To replace a mockup, place the authorized screenshot in public/evidence, strip personal data and metadata, and add an entry to the artifacts object in app/examples.tsx. Use the project slug as the key and supply src, width, height, alt and caption. The image automatically replaces the teaching example. Use captions that identify the test setup, units and source. Only report measurements that can be verified.
- app/interactive.tsx contains the menu, clipboard fallback, filter state and sine-wave model. Input amplitude and output are peak volts. Both traces use the same vertical scale, which expands when clipping is off and output exceeds 2 V. The optional ±2 V limit belongs only to the model.
- app/about/page.tsx contains the biography. To replace the MOSFET cross-section with an approved photograph, pass a portrait object containing src, width and height to AboutFigure. Store the file in public and remove location metadata first.
- app/content.ts accepts a third optional value in each credential tuple for an official verification URL. Only add publicly accessible, verified URLs. Without a URL, no verification link appears.
- app/page.tsx holds the introduction and Person structured data. app/layout.tsx handles navigation, footer, fonts and metadata. app/style.css defines the layout, keyboard focus and reduced motion. app/opengraph-image.tsx produces the default social graphic. app/preview.tsx and app/social/[slug]/route.ts generate individual project previews. public/sa.svg and app/icon.svg are the full and small monograms.
- public/Sondos-Ahmed-CV.pdf is the two-page public CV. Its standalone LaTeX source is cv/main.tex. Compile with pdfLaTeX or Overleaf and use the PDF filename above. Verify the visible text, links, annotations and metadata before replacing it. Keep private phone numbers and telephone links out of the public version.

## Testing

With a production server running, set CHROME_PATH to the absolute path of Chrome or Chromium (default /usr/bin/chromium). Set TEST_URL for a different local port, without a trailing slash. Run npm run qa. Playwright Core uses the installed browser. The script tests the home page, projects, all eight case studies, About and a missing route. It checks horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px, captures mobile and desktop screenshots, runs axe-core checks and exercises navigation, filter persistence through navigation and reload, clipping, reset, credentials, copying, download integrity, controller state changes and project preview URLs. Outputs are under qa/screens and are ignored by Git.

Review screenshots, test touch targets and tab order manually, and verify the downloaded file against public/Sondos-Ahmed-CV.pdf. Automated scans cannot certify full accessibility. Repeat mobile Lighthouse on the deployed URL because hosting and device conditions affect scores.

Run node qa/mobile.cjs with the same environment settings for Chromium touch emulation, mobile axe checks, category controls and a clipping screenshot. Desktop QA writes qa/screens/verified.pdf and compares it byte for byte with the public CV. For screenshots on a new machine, run npm run qa before the mobile suite.

## Replacing the examples

- Analog IC — export an authorized Virtuoso schematic, operating-point report and frequency response. Label the supply, bias and load conditions for each comparison.
- Audio amplifier — add the circuit, input/output traces with scale and load, or an approved build photograph.
- Soda controller — add the original testbench waveform and mark reset, coin input, dispense and change signals.
- Radar — include a presentation slide with its references and preserve the analysis-only scope.
- Solar — include a MATLAB figure with axes, units and data source.
- Quantum — include an original course illustration of the state representation.
- Exam scheduler — use a sanitized run with fictional student identifiers.
- Aleef — use team-approved screens or the business canvas with sensitive financial data removed.

## Project notes

The project slug connects app/content.ts, app/notes.ts and the project illustration. Each note has a question, explanation, example and suggested check. Keep measured evidence separate from examples. The acoustic modem plot comes from the Team A MATLAB export. UDP totals are from investigation 4 and the CSE 231 thresholds follow the firmware and report. Update the count in qa/check.cjs when adding projects.

## Certificate gallery

The records in app/content.ts map to reviewed images in public/credentials. Publish only the redacted NTI preview. The NAID internship is documented in the Protecto case study. Keep original reports, editable presentations, personal identifiers and device secrets outside the published site.

## Interaction and visual QA

The device in app/about/device.tsx is a teaching model. The recruiter specializations use shareable focus parameters. Browser back and forward restore the selection. Printing the overview renders only the chosen project list, the training summary and contact information.

Run node qa/review.cjs against the production server before node qa/visual.cjs. Visual comparisons read approved reference images in qa/reference. Each capture must match dimensions and stay under 2.5% changed pixels after a one-pixel blur and a 32-level channel tolerance. Review changes on the matching review-RUN_ID branch. Update only the affected reference files after inspection. Keep these QA files outside public.

Before deployment run node qa/privacy.cjs and node scripts/thumbs.mjs. Review every public asset manually for identifiers, personal information, authorization and provenance. The automated checks cannot read private text inside scans. Source data, secrets and original coursework archives belong outside the public repository.
