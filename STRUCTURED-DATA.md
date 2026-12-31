# Structured-data publishing policy

Last reviewed: **December 28, 2026**. Review interval: **30 days during maintenance**. The weekly published-site check warns when this date is overdue; it does not claim to research upstream changes automatically.

`.github/structured-data.json` is the reviewed policy and inventory. Source HTML contains complete, self-contained JSON-LD. The validator compares each Organization and WebSite entity with the shared policy definitions, preventing copies from drifting. Page-specific values come from the same HTML headline, canonical link, description and social image that readers and sharing platforms receive. Metadata is embedded before deployment; no browser execution, network fetch or new runtime dependency is needed.

## Approved types and fields

These are TCA publishing requirements, distinct from Google's feature-specific eligibility rules. Google currently specifies recommended rather than mandatory properties for Article and Organization; TCA deliberately requires a useful subset.

| Content | Required representation |
| --- | --- |
| Homepage | WebPage, WebSite and Organization/NGO |
| Events listing and event archive | CollectionPage, WebSite and Organization/NGO |
| Contact | ContactPage, WebSite and Organization/NGO |
| Privacy policy and support | WebPage, WebSite and Organization/NGO |
| Quantum statement and seminar recaps | WebPage plus its mainEntity Article, WebSite and Organization/NGO |
| Individual event details introduced later | Review Event guidance and extend policy/validator before publication |

- Every graph: Schema.org context, absolute stable unique IDs, and resolvable references within the graph.
- Organization: types Organization and NGO, ID, name, URL, logo, tax ID and nonprofit status. The name, EIN and status are verified in existing public TCA content; the logo is an existing site asset. No individual author or external affiliation is inferred.
- WebSite: ID, name, canonical homepage URL, language and publisher.
- WebPage and subtypes: ID, URL, visible headline as name, description, language, website membership and publisher.
- Article: ID, URL, headline, description, language, image, original publication date, substantial modification date, author, publisher, mainEntityOfPage and website membership. Headline, description and image must agree with social metadata; dates must appear in visible time elements. Both current articles are organizational publications attributed visibly to Texas Cyber Alliance.
- Social metadata: description, og:title, og:description, og:url, og:type, og:site_name, og:image, twitter:card, twitter:title, twitter:description and twitter:image.
- Consider additional verified information such as sameAs profiles, richer contact information and image descriptions when it improves the page. Introducing a field requires extending the reviewed profile; warnings about optional fields are advisory. No fabricated values may be added to satisfy a tool.

The supported profile deliberately rejects unreviewed fields or graph patterns; it is not a universal Schema.org validator. Stable entity IDs connect the page, article, website and publisher. Shared organization definitions are repeated in HTML for consumers but checked against one policy definition. JSON object order and indentation are immaterial.

## Existing pages and dates

The Frisco page is a recap, rather than a current event detail. Its original June 19, 2026 publication date is retained. The quantum statement retains December 27, 2026. Both show December 28, 2026 as the substantial markup revision date. These are editorial dates recorded in source, not generated build dates. Sitemap lastmod still comes from committed editorial history and can have a different precision or represent a later change. The validator rejects an article modification date newer than that history.

The events listing is a CollectionPage. Legacy Event blocks contained details absent from visible text, and neither listing nor recap is a dedicated registration/detail page for an upcoming event. Those blocks are removed rather than preserved as misleading primary classifications. Public event descriptions and links remain intact. No new canonical URL is introduced.

The 404, the noindex administrative archive, the noindex subscription confirmation and the two legacy feed redirects are explicit, reasoned exceptions. Checks ensure their conditions still hold. The subscription confirmation retains its existing URL and signup callback, uses `noindex,follow`, and is excluded from generated sitemaps. Its content JSON-LD is removed to match the policy for excluded pages; social-sharing metadata remains intact.

## Checks and review

`npm run build` and the shared GitHub build action both run the same validator against final `_site` HTML, after minification and CSP insertion. Therefore both pre-publication and deployment builds fail on violations. `npm run check:structured-data` repeats validation and regression tests without rebuilding. Python 3.9+ (with timezone data) and Node are required; GitHub's Ubuntu runner provides both. No new npm dependency is added.

Checks cover all generated HTML, missing/unreviewed pages, justified exclusions, strict JSON (including duplicate keys), graph types and required fields, entity references, source/build equality, metadata consistency, editorial dates, published image assets and sitemap inventory. Regression tests introduce missing, malformed and conflicting markup and assert that each is rejected. Errors block publication; an overdue policy review produces an advisory warning. Existing accessibility, responsive-layout, links, mocked-signup, render and sitemap tests remain in place.

Pre-publication also exercises the download-and-validate path against a local preview. The published-site workflow downloads the actual HTML and referenced metadata images after deployment and weekly, then applies the same policy validator. This detects missing or altered markup in the deployed output; it does not infer indexing or search presentation.

Editorial review must still verify that facts, summaries, image choices, authorship and page classifications are truthful. Local checks cannot establish that a search engine will display a rich result or that an affiliation is real.

### External validator evidence

Representative patterns to spot-check: homepage Organization/WebSite, quantum Article, events CollectionPage and ContactPage. Use https://validator.schema.org/ and, for supported Google features, https://search.google.com/test/rich-results . Validate built HTML, not a source preview. An unsupported Google rich-result type is not a Schema.org error. Record checks and limitations with each pattern revision; do not label local profile checks as external certification.

External spot checks on December 28, 2026 used the final generated HTML from this branch, submitted from an isolated GitHub runner without a user browser or account connection.

| Representative page | Schema.org errors | Schema.org warnings |
| --- | --- | --- |
| Homepage (WebPage, WebSite, Organization/NGO) | 0 | 0 |
| Quantum statement (Article and related entities) | 0 | 0 |
| Events listing (CollectionPage) | 0 | 0 |
| Contact (ContactPage) | 0 | 0 |

Evidence: https://github.com/TexasCyberAlliance/texascyberalliance.github.io/actions/runs/52238204829 . The one-time review workflow is removed from the final change; the reviewed local profile remains the deterministic publication gate.

Google Rich Results Test was attempted with generated code from the homepage and quantum statement. The homepage submission returned “Something went wrong — Log in and try again”; the Article test could not be completed in the same anonymous runner. This is an external access limitation, not a passing Google eligibility test. No Google account was connected. Repeat the Google spot check with an authorized test session or a publicly deployed URL during publishing review; the deterministic publication gate does not depend on Google's UI. Evidence: https://github.com/TexasCyberAlliance/texascyberalliance.github.io/actions/runs/52238389910 .


## Sources reviewed

The URLs below were reviewed on December 28, 2026; they are also recorded in the machine-readable policy.

- https://schema.org/docs/releases.html
- https://schema.org/NGO
- https://schema.org/Nonprofit501c3
- https://schema.org/WebPage
- https://schema.org/CollectionPage
- https://schema.org/ContactPage
- https://www.w3.org/TR/json-ld11/
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://developers.google.com/search/docs/appearance/structured-data/article
- https://developers.google.com/search/docs/appearance/structured-data/organization
- https://developers.google.com/search/docs/appearance/site-names
- https://developers.google.com/search/updates

No relevant migration deadline was identified for this initial profile. Track future affected types, source announcement, required action and deadline here. Proposed/pending vocabulary requires an explicit reason and consumer-support review before adoption.

## Austin recap draft

The Austin recap reuses the approved Article graph and organizational authorship. Its proposed publication and modification date is December 30, 2026, when this recap was prepared; confirm the date before merging. The event date remains September 16, 2026. The user-provided Austin event photo is displayed beneath the byline and used consistently in Article and social-sharing metadata, at its original 1200 × 901 dimensions. No new markup pattern or fields are introduced. Article documentation was checked on December 30, 2026 at https://schema.org/Article and https://developers.google.com/search/docs/appearance/structured-data/article .
