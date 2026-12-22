# Website maintenance

Before configuring the production domain or changing DNS, remind the owner to complete the README cutover checklist. Verify that pre-publication tests run against the proposed changes and that main branch protection enforces reviews and required checks. Stop before cutover if either is missing.

Preserve the option for a Texas data map described in README.md. Keep map data separate from presentation so a static public dataset can later be replaced by an HTTPS API. Never expose database credentials or private data in the browser or repo.

Use Google Modern Web Guidance before every HTML, CSS or browser script change. On a GitHub runner or Codespace run npx -y modern-web-guidance@1.0.5 search "action and component" for each feature, then retrieve the matching IDs with npx -y modern-web-guidance@1.0.5 retrieve "<id>". Keep the version pinned; change it here and in both guidance workflows together. Read the full guides including fallback advice. Review Actions guidance logs for navigation, performance, images, forms and accessibility.
Keep URLs stable, semantic headings, keyboard access, skip links, visible focus, image dimensions and responsive layouts. Check links and mobile and desktop pages. Keep the signup callback on /thanks-for-subscribing/. Never submit real addresses during automated testing. Review external requests whenever the embed changes. The build adds a Content-Security-Policy to every generated page, and pages run no scripts unless scripts/build.cjs allows them. Add a new third-party origin only to the page that needs it, record it in DEPENDENCIES.md, and never allow 'unsafe-inline' or 'unsafe-eval' scripts.
Update sitemap files and both XML feeds when publishing posts. Keep production canonical URLs. Never commit credentials.
