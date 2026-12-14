# W2 AI readability, preview for Joe

No production publication, CDN policy change, account access change or analytics change is included. One public HTML version serves people and crawlers. Shopify is unchanged. Existing public URLs, authors, article dates, prices and booking routes are retained.

## Page changes

- Homepage: concise draft service-area and pricing-method introduction. All existing review excerpts are in the initial HTML and in a native, expandable section accessible without JavaScript. Workplace Solutions remains the H1.
- Tenant representation: draft answer-first introduction, approved fee disclosure, and server-rendered initial calculator and Health Check content. Existing interactive steps and backend handling are retained.
- Buyers agency: draft answer-first introduction and approved fee disclosure.
- Office fitout: draft answer-first introduction and approved fee disclosure. Keeps client-side project management distinct from licensed construction work.
- Furniture: draft answer-first introduction and approved fee disclosure. Keeps online shopping distinct from quoted project delivery and installation.
- Cleaning: draft answer-first introduction, Newcastle CBD and Lake Macquarie coverage and monthly quality assurance retained.
- Flourish: draft answer-first introduction, visible breadcrumb and Service/provider structured data.
- About: link to the new business-facts page.
- New /about/facts: owner-confirmed entity, ABN, established year, actual services, roles, licence wording, insurance, ISO working-towards status, fee disclosure and contact. Visible review date.
- Shared footer on all pages using it: business-facts link, address with appointment wording, pillar-specific coverage, company name, ABN and established year. Links to the existing public Google listing.
- Public pages that lacked breadcrumbs: a visible footer breadcrumb and matching BreadcrumbList. Existing article/service breadcrumbs are retained without duplication. The exact route list is in src/lib/footer-breadcrumbs.ts; no private routes or query strings are used.
- Shared organisation schema: legal entity and ABN, LocalBusiness type, image and verified public Google listing. The footer supplies matching visible facts.
- Sitemap: adds the facts page, fills missing dates from recorded source history and marks the changed service pages with this revision date. Existing article/case dates remain unchanged. Every current sitemap URL has a lastmod.
- Robots: documents the existing wildcard allowance and API exclusion. No new crawler-specific restriction or exception.
- IndexNow: prepared public verification file, explicit production release script, and guard tests. Defaults to dry run; no automatic deployment hook or submission is active.

## Content review markers and factual decisions

The only review placeholder is [DRAFT: Joe to approve], on the homepage and six service openings. It is visible in local/preview builds and omitted only by a production build after owner release approval. There are no placeholder FAQ answers or invented prices. Existing visible FAQs already cover the main service questions; their matching markup is retained. Existing organisation/Sarah article authors are not reassigned to Joe.

Joe confirmed the legal name, ABN, $20M public liability cover, ISO working-towards wording and the exact fee disclosure. The page says Not certified. Joe's decade of experience is distinguished from YOS being established in 2025. If publication is later than 14 December, review the actual revision dates before release.

## Verification and remaining release checks

- Production build and full existing unit/regression suite pass locally.
- Brand check passes. No new em/en dashes, restricted client claims or supplier endorsements.
- Responsive checks cover 11 representative pages at 390, 768 and 1440 pixels, with no horizontal overflow, one H1, no page JavaScript errors and no scoped WCAG A/AA axe violations.
- JavaScript-disabled checks confirm the tenant form/calculator initial content and all homepage review excerpts.
- Four IndexNow tests cover preview rejection, dry run, URL restrictions and deployed-key verification. Network is mocked in these tests.
- A local full-sitemap fetch checks every URL for main content, one H1, unique title, parseable JSON-LD, a lastmod and no noindex. Preview deployments intentionally remain non-indexable.
- Schema.org code-snippet validation of the updated business-facts graph and the changed Flourish Service/provider fields reports zero errors and zero warnings. Google Rich Results code-snippet test reports valid Organization and LocalBusiness items, with one optional priceRange warning. No price range has been invented. Result: https://search.google.com/test/rich-results/result?id=8d297c7zgyi0MUvTzZFBRg . The Vercel preview requires sign-in, so external URL-fetch validation is blocked by preview protection; code validation is not a live crawl test. Required hosted CI remains a release gate.
- Cloudflare rule review remains separate. No WAF/bot protection was disabled. Dashboard steps and proposed GA4/aggregate log measurement are in W2_MEASUREMENT_AND_RELEASE.md.
- The private audit is delivered in the workspace, not committed to this public repository. No owner-dashboard findings or credentials are published here.

AI visibility and organic rankings are outcomes to measure, not guaranteed by these changes. FAQPage is retained for accurate visible questions and answers, without promising a Google FAQ rich result.
