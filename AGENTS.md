# Website maintenance

## Direct GitHub access only

Use direct GitHub tools or authenticated Git/gh for repository reads, edits, pull requests, merges, publishing, and deployment checks. Never use the user's browser for GitHub work or as a fallback when a direct request fails. Caleb has explicitly rejected browser-based GitHub workflows. Diagnose direct-access failures and report the precise blocker; do not suggest browser access as the remedy.

Every newly published canonical URL must appear in the XML sitemap. Keep accurate lastmod dates for substantial page changes; never use the build time as a substitute.

Before configuring the production domain or changing DNS, remind the owner to complete the README cutover checklist. Verify that pre-publication tests run against the proposed changes and that main branch protection enforces reviews and required checks. Stop before cutover if either is missing.

Preserve the option for a Texas data map described in README.md. Keep map data separate from presentation so a static public dataset can later be replaced by an HTTPS API. Never expose database credentials or private data in the browser or repo.

Use Google Modern Web Guidance before every HTML, CSS or browser script change. After `npm ci --ignore-scripts`, on a GitHub runner or Codespace run `npm run --silent guidance -- search "action and component"` for each feature, then retrieve matching IDs with `npm run --silent guidance -- retrieve "<id>"`. Use the exact dependency in package.json and its integrity-locked package-lock.json; do not invoke @latest or duplicate a version in workflows. Dependabot proposes weekly, separate update PRs after the seven-day release cooldown; review both guidance workflows before merging. Read the full guides including fallback advice. Review Actions guidance logs for navigation, performance, images, forms and accessibility.
Keep URLs stable, semantic headings, keyboard access, skip links, visible focus, image dimensions and responsive layouts. Check links and mobile and desktop pages. Keep the signup callback on /thanks-for-subscribing/. Never submit real addresses during automated testing. Review external requests whenever the embed changes. The build adds a Content-Security-Policy to every generated page, and pages run no scripts unless .github/actions/build/action.yml allows them. Add a new third-party origin only to the page that needs it, record it in DEPENDENCIES.md, and never allow 'unsafe-inline' or 'unsafe-eval' scripts.
Update sitemap files and both XML feeds when publishing posts. Keep production canonical URLs. Never commit credentials.

Prefer delivering first-party browser CSS and JavaScript inline in generated HTML whenever practical, avoiding additional HTTP requests. Keep shared source CSS readable; the build embeds it. Keep necessary first-party browser JavaScript inline and hash-authorized by CSP. External provider code such as MailerLite is a documented exception: load it only on pages that need it. Build/test JavaScript is embedded in `.github/actions/` composite actions, never published or fetched by browsers; do not add a `scripts/` folder. Local `npm run build` and `npm run check:render` execute that same embedded code.
