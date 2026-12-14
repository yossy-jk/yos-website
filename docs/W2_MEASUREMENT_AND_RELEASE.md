# W2 measurement and release notes

Preview only. No GA4, Cloudflare, Bing account settings or production publication changed by this branch.

## AI referrals, proposed GA4 configuration

In the existing authorised GA4 property, review Admin > Data display > Channel groups. Create a custom channel group copied from the default, with an AI referrals channel placed before Referral. Match source exactly to chatgpt.com, perplexity.ai, claude.ai, gemini.google.com and copilot.microsoft.com, with an optional www prefix. Keep other channels and the primary channel group unchanged until Joe approves the concrete configuration. Validate with actual observed session sources before treating it as a complete count. Referrer suppression, apps and privacy settings can hide AI traffic.

Compare equivalent periods using session source/medium, landing page, engagement and generate_lead. Keep phone_click intent separate from completed calls. GA4 covers consented measured visits, not a CRM count. No synthetic enquiries are needed.

## Weekly crawler counts

Use an authorised Cloudflare or host log export if available. Group by UTC week and crawler name: OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, GPTBot, ClaudeBot, Googlebot and Bingbot. Count requests, 2xx, 403, 429 and other responses separately. Retain aggregate counts only, not IP addresses, paths containing personal data or raw request records. A matching user-agent is a claimed identity unless the provider's published IP verification also succeeds. No logging pipeline or recurring monitor has been enabled.

Cloudflare dashboard access is needed to identify the matched blocking rule and obtain logs. In Security > Settings, filter Bot traffic and inspect AI Crawler and Agent access policies. Review search, agent and training policies independently. Match actual requests to events before changing any setting. Do not turn off WAF protection or create a broad unverified user-agent bypass. Training access is Joe's decision. No CDN setting was changed.

## IndexNow release step

The public ownership token is at /indexnow-key.txt. It is not an account credential. The script follows https://www.indexnow.org/documentation and defaults to dry run. It validates each supplied path against the live public sitemap and rejects queries, fragments and other hosts. Preview environments cannot submit. It checks the deployed ownership file before any submission.

After Joe approves and publishes the production release, include only that release's changed public paths:

```sh
node scripts/indexnow-publish.mjs /about/facts /tenant-rep /office-fitout /furniture
```

Review that dry run first. A release operator can then run the same command with --submit, VERCEL_ENV=production and INDEXNOW_ENABLED=true. Do not set these variables on preview builds. No automatic hook has been activated and no URL has been submitted in this task. IndexNow receipt does not guarantee indexing, citation or ranking. Bing verification remains an owner action; no account claim has been started.

## Review before publishing

Check the visible [DRAFT: Joe to approve] openings in the preview. The marker appears in local and Vercel preview environments; the approved production build omits it. No user-agent detection is involved. Confirm the publication date if release happens after 14 December 2026. Review the facts page and disclosure. Keep original authors and dates on existing articles, including Sarah-authored and organisation-authored content. Do not attribute those to Joe automatically.

FAQPage can express the visible questions and answers. It does not confer a Google FAQ rich result or an AI citation. llms.txt is optional and has not been added; the public HTML and crawlability are the priority.
