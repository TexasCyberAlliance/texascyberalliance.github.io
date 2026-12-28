# Texas Cyber Alliance

## Before changing the production domain

**Hold the Pages custom domain and DNS changes until all three checks below are verified.**

- [ ] Run accessibility, internal link, mobile layout and mocked signup tests against the proposed files in each pull request. Keep the published-site tests as a separate check.
- [ ] Protect `main` with a branch rule or ruleset requiring pull requests, passing checks and one other founder’s approval. Confirm another reviewer has access.
- [ ] Verify a failing test blocks a sample pull request and direct pushes are restricted. Record the evidence here before cutover.

## Future Texas cybersecurity map

GitHub Pages can serve a map at `/map/` with county boundaries in GeoJSON. Load the map code only on that page. Keep geometry separate from metrics and join them by five-character county FIPS code. Provide a table with the same data, sources and update time. Distinguish missing or withheld values from zero.

Start with approved public aggregates in a static JSON file. For fresher data, keep the same response format and switch the data URL to a read-only HTTPS API backed by a database. Configure CORS for the website origins and review any content security policy. Keep database credentials and sensitive records on the server. If the API fails, label the last successful snapshot with its date or show data as unavailable.

Readable HTML is built into `_site/` with conservative HTML minification and published by GitHub Actions. Run `npm ci --ignore-scripts` and `npm run build` locally. The build replaces each shared `/site.css` link with an inline `<style>` block at the same position, preserving cascade order and avoiding a stylesheet request. Keep editing the shared, readable `site.css`; no source HTML changes are needed. The standalone CSS URL remains available for source previews and existing clients. Because GitHub Pages cannot send security headers, the build also adds a Content-Security-Policy meta tag to each generated page; see DEPENDENCIES.md. Browser comparisons verify identical text and pixels at mobile and desktop sizes and assert generated pages never request `/site.css`. Only generated HTML is minified; source stays readable. Comments, meaningful whitespace, preformatted content, attributes, inline styles and scripts are preserved. Pre-publication checks serve `_site/`. New public files or directories must be added to the asset list in `.github/actions/build/action.yml`. To activate this deployment workflow, set repository Settings → Pages → Source to GitHub Actions after merging. Edit the relevant index.html through GitHub in a branch, review the diff and checks, then merge. Shared styles live in site.css. Keep repeated header and footer markup consistent. See AGENTS.md for maintenance requirements.

Preview at https://texascyberalliance.github.io/ before configuring the custom domain. Verify domain ownership in GitHub first. Preserve mail records and check both hostnames and HTTPS after cutover. Test signup with a consenting test address before retirement of WordPress. The feeds are snapshots and the legacy feed directories land on HTML redirects. Use /feed/index.xml for RSS readers.

Prefer delivering first-party browser CSS and JavaScript inline in generated HTML whenever practical, avoiding additional HTTP requests. Keep shared source CSS readable; the build embeds it. Keep necessary first-party browser JavaScript inline and hash-authorized by CSP. External provider code such as MailerLite is a documented exception: load it only on pages that need it. Build/test JavaScript is embedded in `.github/actions/` composite actions, never published or fetched by browsers; do not add a `scripts/` folder. Local `npm run build` and `npm run check:render` execute that same embedded code.

Generated HTML includes CSP and `no-referrer` policies, including feed redirects. Source previews do not receive build-generated policies. Tests verify no Referer headers on page requests, policy presence, identical mobile/desktop rendering, and mocked signup. Meta CSP does not support header-only directives such as `frame-ancestors` or report-only policies.

## Sitemap dates and new pages

Every build generates both `/sitemap.xml` and the legacy `/sitemap_index.xml` alias from the HTML actually being published. Indexable pages must have one canonical URL on `https://texascyberalliance.org/`; redirects, 404 and pages marked `noindex` are excluded. Add a new public directory to the build asset list as usual; its canonical page is then included automatically, without editing XML by hand.

`lastmod` is the Git commit timestamp of the most recent editorial change to that page. The build compares normalized source HTML through the page's history, including text, links, image references, semantic markup, scripts and structured data. Changes to referenced local image bytes also advance the date, even when the image URL stays the same. Formatting, comments, stylesheet changes and footer copyright-year rollovers do not advance the date. When an external data change materially changes page content, update the corresponding source content or JSON-LD in the same commit so the change is represented in history. Commit content changes before building locally. Both deployment and pre-publication checks fetch full history, and the build fails on shallow history or uncommitted editorial changes instead of inventing dates.

The earliest verified dates are the December 19, 2026 static-site publication commits. They describe that publication, not the original WordPress article publication dates. Existing XML files retain a snapshot for source previews; generated `_site` sitemaps are authoritative and update on every deployment. Sitemap regression tests run before publication.

## Guidance tool updates

`modern-web-guidance` is an exact devDependency in `package.json`, with its resolved artifact and integrity recorded in `package-lock.json`. Run `npm ci --ignore-scripts` and `npm run --silent guidance -- search "your query"` (or `retrieve "guide-id"`) to use that version locally. Both guidance workflows use the same locked install and run on pull requests, so a proposed upgrade is exercised before merge.

Dependabot checks npm weekly and opens a separate PR for guidance upgrades, including major versions, after the existing seven-day release cooldown. Other npm updates stay grouped. The pin and lockfile change together in the update PR; merging is still reviewed, not automatic. Updates become active after this configuration is merged into main. No guidance tooling is published as a browser asset.

## Structured data

Every indexable canonical page has embedded Schema.org JSON-LD and consistent sharing metadata. See STRUCTURED-DATA.md for the reviewed types, fields, exceptions, editorial dates and sources. `.github/structured-data.json` records the exact inventory and shared entity definitions. Add a reviewed entry when introducing a page or pattern.

Both `npm run build` and the GitHub build action validate the final generated HTML and run failure-case regressions. Repeat with `npm run check:structured-data`. The published-site workflow applies the same checks to downloaded production HTML after deployment and weekly. The 30-day source-review reminder is advisory; factual review and external validator spot checks remain part of publishing review.
