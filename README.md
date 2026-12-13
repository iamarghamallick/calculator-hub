# Calculator Hub

Static Next.js App Router project with 61 calculators across six categories. This is a development candidate. See AUDIT.md before publishing. Use Node 24 and npm 11.

## Start locally

```sh
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000. Set NEXT_PUBLIC_SITE_URL to your HTTPS origin without a final slash and NEXT_PUBLIC_EMAIL to a monitored address. Next/font downloads Inter and Manrope at build time. Network access is required for dependency installation and the first build. Commit the lockfile after testing your selected versions. The package uses latest tags where compatible versions have not been validated.

## Verification

```sh
npm run verify
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run e2e
npx lhci autorun
npx serve out
```

The first command works without npm install on Node 24. npm run format rewrites source with Prettier. The build generates social PNGs from the registry before Next exports pages, then creates the service worker in out. The GitHub workflow runs checks on push and pull requests. When testing offline, load the production site on HTTPS or localhost and allow the worker to finish installing. Reload with network disabled. Check English and Hindi paths independently. Previously installed workers may serve the old version until all tabs close.

## Structure

- app/ contains static route generation, Metadata API, robots, manifest, sitemap, CSS and 404.
- config/ contains the registry, dated sample assumptions, locale list and deployment settings.
- components/ contains client input, search, storage, consent and chart views.
- lib/core.ts validates fields and models loans and tax. lib/calculators/ holds one pure module per tool.
- guides/ contains trusted MDX. Never compile user-submitted MDX.
- public/ contains icons and pre-rendered social cards.
- tests/ contains Vitest, dependency-free assertions and Playwright flows.
- og.ts and cache.mjs generate deployment assets.

## Adding a calculator

Create a default export in lib/calculators/ accepting an ordered number array and returning Output. Import it into config/registry.ts and append a Tool with a unique slug, both titles, category, labels, field limits and defaults, SEO text, worked example, formula, five FAQ pairs, related slugs and run. Options are zero-indexed. A trailing asterisk on the internal label enforces integers. Date labels use UTC days and Time labels use minutes after midnight. Keep those words capitalised only for those special fields. Fields use strings for defaults. The first property of values is primary. Use a custom React component in CalculatorShell for unusual interactions. Add a known answer to tests/expected.ts and update the count assertion in tests/edge.ts. Update FORMULAS.md and check metadata. Build generates the new route, sitemap entry and OG image automatically.

## Deployment

For Vercel import the repository, set Node 24 and npm run build, and select out as the static output directory. For Netlify use the included netlify.toml with Node 24. Set environment values before the build. Serve extensionless HTML and use 404.html for unknown paths. Avoid SPA catch-all rewrites. Check that /sw.js returns JavaScript, that canonical URLs match redirects and that all legal pages reflect the actual operator. No server secrets belong in NEXT_PUBLIC variables.

## Data and privacy

Browser storage holds the last 20 distinct calculations, recent tools, feedback, favorites and named scenarios. JSON export includes preferences. Import requires explicit replacement and intentionally does not restore analytics consent. Use only backups you trust. Inputs enter URLs, which can appear in history, access logs or third-party services. Avoid personal data. Widgets append embed=1 to the query. Embedded storage availability depends on host browser policy. Consent choices are independent per origin. GA4 and Plausible are optional. Leave both settings empty until privacy review. NEXT_PUBLIC_ADS=true reserves space without loading a network.

## Feature ideas by value relative to effort

1. High value, low effort — add an accessible compare-saved-scenarios view with changed fields highlighted.
2. High value, medium effort — support arbitrary course rows, students and expense participants.
3. High value, medium effort — version each rule set with an official source and an annual review reminder.
4. Medium value, low effort — allow pinning a calculator as a home-screen shortcut.
5. Medium value, high effort — support irregular rate changes and dated prepayments for floating-rate loans.
