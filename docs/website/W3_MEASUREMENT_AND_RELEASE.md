# Measurement and release steps, not executed

## Analytics

No GA4 administration or tracking code was changed. In the active YOS GA4 property, Admin > Data display > Channel groups, create a custom group copied from the default. Add an AI assistants channel before Referral, matching source domains chatgpt.com, claude.ai, gemini.google.com, copilot.microsoft.com and perplexity.ai. Check actual collected source values before finalising the regex and include subdomains only if observed. Keep Direct and untagged traffic unattributed; this group cannot identify all AI visits. Use Session source/medium and the custom channel dimension in Traffic acquisition. Keep YOF's property and commerce data separate.

## Logs

Use existing Vercel Observability / Logs and Cloudflare Analytics exports if available under the current plan. Aggregate by week, public route, User-Agent family, response status and negotiated Content-Type only. Do not add per-request application instrumentation, IP storage, query strings or visitor identity. Access and log retention were not verified here. Spoofable User-Agent counts are requests labelled as bots, not authenticated agent counts. A denied bot request is not a citation.

## Citation reporting

Bing Webmaster Tools > AI Performance, if available for the verified site, reports supported AI citation surfaces. Read the account's coverage and date range before interpreting it. In Google Search Console, Performance > Search results reports Search clicks and impressions; do not claim a separate exhaustive ChatGPT or AI citation report. Google AI feature traffic is included under the documented Search reporting scope. Manual monthly questions are recorded in W3_TEST_QUESTIONS.md, not scheduled.

## IndexNow

The preview contains a public ownership key file and scripts/indexnow.mjs. No submission has been sent. Keep the prior deployed agent-pages registry as a release artifact. After Joe approves and a real production deployment succeeds, run the script with --before=the-prior-registry.json to review changed, added and removed URLs. The default is dry run. Submission additionally requires --submit, --production-commit=<exact deployed HEAD> and VERCEL_ENV=production. Do not run it merely because a preview built. An acknowledgement is not proof of indexing.

## Build architecture and cache checks

The build renders Next once, extracts each sitemap page's main HTML into Markdown, generates the index, then renders a second time so the proxy embeds that exact public page registry. A final extraction and parity check must pass against the same registry. Dynamic public pages are fetched by GET from a temporary loopback Next server started in preview mode; no forms are submitted. Temporary servers are stopped on success and failure. There is no runtime crawl, separate text CMS or user-agent detection. All public pages are captured via the temporary loopback HTTP server, so generation does not depend on undocumented Next build-file paths. The extra build pass is a deliberate build-time cost.

The Vercel preview uses a response-header append transform for Accept because Next overwrites conventional custom Vary headers. Append preserves the framework's own RSC values without hard-coding them. This must be checked at the CDN before release, not assumed from a local unit test. Both representations of a shared URL must preserve Vary: Accept plus Next's RSC-related Vary values. Test HTML, Markdown, HTML sequentially at the preview CDN after deployment. Preview has its own global noindex header by design. This protection must not be removed merely to satisfy the production-only noindex expectation. In a production-mode local fixture, the shared Markdown representation must have no noindex; .md aliases must have noindex and an HTML canonical Link header. Unknown aliases must return 404.

## Joe's release decisions

1. Review the preview and fact-conflict table. No published price, fee, licence or service-area change is authorised by this technical branch.
2. Review the ClaudeBot 403 in CDN/host events and decide on the account policy separately. Origin robots changes do not override a firewall block.
3. Approve or revise answer-first drafts and the noindexed facts page. They are not silently promoted into public indexed copy.
4. Approve a production release only after required CI and CDN representation checks. No merge, production deployment, DNS, CDN, firewall or Shopify change was made by this work.
5. After release, check crawler fetches and submit only the real changed URL set through IndexNow. No mass resubmission or guarantee of ranking/citation improvement.

Rollback is the prior approved application deployment. Restore the prior proxy, generated asset set and robots/llms files together. No schema or content fact changes need to be unwound. Existing YOS OS connection and tracking remain inactive throughout.

## Current primary references

- Next Proxy: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
- Next metadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- IndexNow: https://www.indexnow.org/documentation
- llms.txt proposal: https://llmstxt.org/
- Google robots interpretation: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
- GA4 custom channel groups: https://support.google.com/analytics/answer/13051316
- Google AI features reporting: https://developers.google.com/search/docs/appearance/ai-features
- Bing AI Performance: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview

Provider reporting availability must be confirmed in the real account. No new permissions or subscriptions requested.

- Vercel response-header transforms: https://vercel.com/changelog/transform-rules-are-now-available-in-vercel-json
