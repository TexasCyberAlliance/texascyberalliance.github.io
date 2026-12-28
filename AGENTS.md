# Website maintenance

## Direct GitHub access only

Use direct GitHub tools or authenticated Git/gh for repository reads, edits, pull requests, merges, publishing, and deployment checks. Never use the user's browser for GitHub work or as a fallback when a direct request fails. Caleb has explicitly rejected browser-based GitHub workflows. Diagnose direct-access failures and report the precise blocker; do not suggest browser access as the remedy.

Every newly published canonical URL must appear in the XML sitemap. Keep accurate lastmod dates for substantial page changes; never use the build time as a substitute.

Before configuring the production domain or changing DNS, remind the owner to complete the README cutover checklist. Verify that pre-publication tests run against the proposed changes and that main branch protection enforces reviews and required checks. Stop before cutover if either is missing.

Preserve the option for a Texas data map described in README.md. Keep map data separate from presentation so a static public dataset can later be replaced by an HTTPS API. Never expose database credentials or private data in the browser or repo.

Use Google Modern Web Guidance before every HTML, CSS or browser script change. After `npm ci --ignore-scripts`, on a GitHub runner or Codespace run `npm run --silent guidance -- search "action and component"` for each feature, then retrieve matching IDs with `npm run --silent guidance -- retrieve "<id>"`. Use the exact dependency in package.json and its integrity-locked package-lock.json; do not invoke @latest or duplicate a version in workflows. Dependabot proposes weekly, separate update PRs after the seven-day release cooldown; review both guidance workflows before merging. Read the full guides including fallback advice. Review Actions guidance logs for navigation, performance, images, forms and accessibility.
Keep URLs stable, semantic headings, keyboard access, skip links, visible focus, image dimensions and responsive layouts. Check links and mobile and desktop pages. Keep the signup callback on /thanks-for-subscribing/. Never submit real addresses during automated testing. Review external requests whenever the embed changes. The build must add `upgrade-insecure-requests` to the enforced Content-Security-Policy meta tag, immediately after the charset, on every generated HTML page, including all future pages, feed redirects and the 404 page. Keep the directive in the shared base policy and retain the pre-publication and published-site assertions. The build adds a Content-Security-Policy to every generated page, and pages run no scripts unless .github/actions/build/action.yml allows them. Add a new third-party origin only to the page that needs it, record it in DEPENDENCIES.md, and never allow 'unsafe-inline' or 'unsafe-eval' scripts.
Update sitemap files and both XML feeds when publishing posts. Keep production canonical URLs. Never commit credentials.

Prefer delivering first-party browser CSS and JavaScript inline in generated HTML whenever practical, avoiding additional HTTP requests. Keep shared source CSS readable; the build embeds it. Keep necessary first-party browser JavaScript inline and hash-authorized by CSP. External provider code such as MailerLite is a documented exception: load it only on pages that need it. Build/test JavaScript is embedded in `.github/actions/` composite actions, never published or fetched by browsers; do not add a `scripts/` folder. Local `npm run build` and `npm run check:render` execute that same embedded code.

## Structured data and publishing metadata

### Sources and currency

- Use Schema.org for vocabulary definitions, W3C for JSON-LD syntax, and current official search-engine documentation for feature eligibility. Continue using Modern Web Guidance for its applicable guidance.
- Before introducing or changing a structured-data type, check its current official documentation. Do not rely solely on remembered requirements, examples copied from other sites, or Web Almanac adoption statistics.
- Maintain a structured-data policy recording approved page types, required and recommended fields, source URLs, last-reviewed dates, and relevant deprecation deadlines.
- During website maintenance, refresh that policy if its last review is more than 30 days old. Review announced changes affecting existing markup before their effective dates.
- Treat proposals and pending vocabulary as items to evaluate. Adopt them only with a documented reason and consideration of consumer support.

### Markup requirements

- Embed Schema.org JSON-LD directly in the published HTML using `<script type="application/ld+json">`. Do not require browser JavaScript or a third-party service to generate it.
- Classify each indexable canonical page using the most specific applicable type in the maintained policy. Explicitly document any exceptions.
- Describe TCA consistently using an Organization/NGO identity and a stable absolute `@id`. Link articles and other relevant entities to that identity.
- Use Article for statements, articles and event recaps; Event for individual event details; WebSite for the website; and appropriate WebPage subtypes for informational pages.
- Mark up only accurate facts supported by visible page content or verified public organizational information. Do not invent authors, affiliations, ratings, credentials, event details or other missing values.
- Keep headlines, authorship, descriptions, canonical URLs, images and dates consistent across visible HTML, JSON-LD and social-sharing metadata. Use shared metadata where practical to prevent conflicting copies.
- Preserve original publication dates. Update modification dates only for substantial changes. Never substitute build or deployment timestamps.
- Keep Open Graph and Twitter metadata alongside Schema.org markup. Social-sharing metadata does not satisfy the JSON-LD requirement.

### Validation and publication

- Validate final generated HTML, including JSON parsing, expected types, policy-required fields, canonical URLs, entity references and date consistency.
- Run these checks in both pre-publication validation and the deployment build. Fail on errors; report advisory recommendations separately.
- Include regression cases demonstrating that missing, malformed and conflicting markup are rejected.
- Review factual accuracy and page relevance manually; passing automated checks does not establish either.
- When adding or materially changing a markup pattern, check representative generated HTML with the Schema.org Validator and, where applicable, Google's Rich Results Test. Record results and unresolved limitations.
- After deployment, verify that affected public pages retain the expected markup. Preserve existing sitemap, lastmod and publication requirements.

The reviewed profile and exact page inventory are in `.github/structured-data.json`; rationale, required/recommended fields and review evidence are in `STRUCTURED-DATA.md`. The shared build action validates final HTML automatically. Run `npm run check:structured-data` to repeat validation without rebuilding. Keep the validator inside its composite action; do not add a scripts directory. Extend the reviewed profile and its failure cases before publishing a new pattern. The 30-day review interval is a TCA maintenance rule, not a standards requirement; this file does not schedule research.
