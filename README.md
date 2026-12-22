# Texas Cyber Alliance

## Before changing the production domain

**Hold the Pages custom domain and DNS changes until all three checks below are verified.**

- [ ] Run accessibility, internal link, mobile layout and mocked signup tests against the proposed files in each pull request. Keep the published-site tests as a separate check.
- [ ] Protect `main` with a branch rule or ruleset requiring pull requests, passing checks and one other founder’s approval. Confirm another reviewer has access.
- [ ] Verify a failing test blocks a sample pull request and direct pushes are restricted. Record the evidence here before cutover.

## Future Texas cybersecurity map

GitHub Pages can serve a map at `/map/` with county boundaries in GeoJSON. Load the map code only on that page. Keep geometry separate from metrics and join them by five-character county FIPS code. Provide a table with the same data, sources and update time. Distinguish missing or withheld values from zero.

Start with approved public aggregates in a static JSON file. For fresher data, keep the same response format and switch the data URL to a read-only HTTPS API backed by a database. Configure CORS for the website origins and review any content security policy. Keep database credentials and sensitive records on the server. If the API fails, label the last successful snapshot with its date or show data as unavailable.

Readable HTML is built into `_site/` with conservative HTML minification and published by GitHub Actions. Run `npm ci --ignore-scripts` and `npm run build` locally. The build replaces each shared `/site.css` link with an inline `<style>` block at the same position, preserving cascade order and avoiding a stylesheet request. Keep editing the shared, readable `site.css`; no source HTML changes are needed. The standalone CSS URL remains available for source previews and existing clients. Browser comparisons verify identical text and pixels at mobile and desktop sizes and assert generated pages never request `/site.css`. Only generated HTML is minified; source stays readable. Comments, meaningful whitespace, preformatted content, attributes, inline styles and scripts are preserved. Pre-publication checks serve `_site/`. New public files or directories must be added to the asset list in `scripts/build.cjs`. To activate this deployment workflow, set repository Settings → Pages → Source to GitHub Actions after merging. Edit the relevant index.html through GitHub in a branch, review the diff and checks, then merge. Shared styles live in site.css. Keep repeated header and footer markup consistent. See AGENTS.md for maintenance requirements.

Preview at https://texascyberalliance.github.io/ before configuring the custom domain. Verify domain ownership in GitHub first. Preserve mail records and check both hostnames and HTTPS after cutover. Test signup with a consenting test address before retirement of WordPress. The feeds are snapshots and the legacy feed directories land on HTML redirects. Use /feed/index.xml for RSS readers.

## HTML security policies

Every HTML page declares a Content Security Policy immediately after its charset (or first in the head for feed redirects) and a `no-referrer` policy. CSP defaults to denying resources, allows local images and styles, and blocks base URL changes, objects, frames, fonts, and ordinary-page scripts, connections, and form submissions. Inline styles remain allowed for the build-inlined stylesheet and MailerLite form styling.

Only the contact page permits MailerLite scripts, API connections, and form submissions. Its two inline scripts use SHA-256 hashes rather than allowing arbitrary inline JavaScript. The build recomputes those hashes after HTML minification; when editing inline source scripts, update source CSP hashes too for direct source previews. Provider scripts can change, so PR checks load the provider, record origins without query strings, detect CSP violations, and mock signup without sending real addresses. `no-referrer` suppresses the Referer header on outgoing requests and links.

These are HTML policies, not HTTP response headers. GitHub Pages cannot configure custom response headers. Header-only controls such as `frame-ancestors`, HSTS, and report-only CSP are not supplied by these meta tags. Blocking frames within our pages does not prevent other sites from framing our pages. CSP allows the provider's JSONP endpoint for signup; this is a compatibility policy, not a strict hash-only CSP for third-party code. No reporting service is configured.
