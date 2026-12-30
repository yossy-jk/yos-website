# YOS furniture campaign visitor audiences

## Verified destinations

- YOS only: https://www.yourofficespace.au/furniture/newcastle-maitland.
- Google Ads account 112-730-8680. Audience 9529008239, YOS Furniture 2027 - Google ad visitors - 30 days. Dedicated remarketing-only destination AW-17900242122/oTTjCI-bhtgdEMqJwNdC. It is not the primary furniture enquiry conversion and sends no invented value or revenue.
- Meta portfolio Your Office Group, 1184685237710114. Ad account 1680580427146501. Dataset 2106158563431119, YOS Website - Consented Advertising. Audience YOS 2027 - Meta ad visitors - 30 days, 30-day retention, from this dedicated source.
- Meta creation and audience success confirmations were observed on 30 December 2026. Automatic Conversions API was unchecked at creation. Automatic matching, automatic events and automatic page/product details are off. Only yourofficespace.au and its subdomains are allowed as event sources.
- Your Office Furniture is on hold. No YOF code, Shopify pixel, catalogue, audience or customer data is included.

## Consent and entry qualification

Separate, versioned Google and Meta choices are required. Missing, expired, malformed or withdrawn consent, Global Privacy Control and non-production origins fail closed. An analytics acceptance is not advertising permission. Advertising permission cannot override an analytics opt-out. Closing the notice grants nothing.

Google entry context is the exact furniture campaign landing page with an opaque gclid, gbraid or wbraid. Optional gad_source and gad_campaignid values must be bounded numeric identifiers; they never qualify a visit without a valid click marker and are not stored in the session marker. Google documents these automatically appended aggregate parameters at https://support.google.com/google-ads/answer/16193746. Optional source and medium must match google/cpc, and any campaign label must be furniture_2027. These markers are acquisition context, not proof of billed advertising attribution. Do not interpret a synthetic diagnostic marker as a real ad click.

Meta entry context is that exact landing page with utm_source=meta, utm_medium=paid_social and utm_campaign=furniture_2027. An optional opaque fbclid is allowed. Conflicting platforms, duplicate parameters, other query keys or fragments fail qualification. Meta also refuses query-bearing referrers. No organic browsing history is backfilled.

Only after provider permission does the browser retain a fixed provider label, visit time and queued-event state for at most 30 minutes. It does not retain raw click IDs or complete URLs in the audience marker. Native advertising tools may receive the qualified campaign URL and click ID. No form fields, contact details, free-text briefs or project selections are passed as event payloads. All other query fields fail entry qualification.

Google uses the existing single GTM runtime, with its separate verified Ads destination. The existing empty published GTM container is not replaced with older unpublished draft tags. Meta uses its verified dataset, automatic configuration off before initialisation, and one targeted PageView per qualifying visit. No no-script pixel is installed.

Withdrawal removes pending advertising commands, revokes provider permission, clears accessible advertising cookies and reloads any active advertising runtime. Private-page navigation also shuts down an active audience runtime. Consent is checked before every membership command and on a five-second expiry/GPC timer.

## Enquiries and campaign activation

An accepted, non-preview furniture enquiry sets a local no-contact-details suppression marker and clears the visit marker. Failed delivery, preview forms and calendar clicks do not do this. No fake lead conversion is emitted for audience membership.

This local suppression stops future membership events; it does not retroactively remove an existing provider member. Before any retargeting ad is launched, configure and verify provider-side accepted-enquiry exclusions or an approved suppression process. Do not claim that clearing browser cookies removes historical provider data.

Both visitor audiences remain unused by ads. Creating or populating them does not authorise new ad campaigns, customer-list uploads, lookalikes or budget changes. No retargeting ads are enabled by this release.

## Validation and release

Automated tests execute the actual source and form handler with synthetic state. They cover independent providers, consent/GPC/expiry, wrong source, malicious URLs, duplicate prevention, analytics opt-out, accepted-enquiry suppression and preview exclusions.

scripts/audience-native-ui.mjs tests native vendor libraries in an isolated browser against a local production build. Every measurement request is intercepted, so synthetic browser QA cannot create real provider members or conversions. Native-request evidence is distinct from provider ingestion and eventual audience size. A live diagnostic check after deployment must be recorded separately; platform population and eligibility may be delayed or below privacy thresholds.

Deploy only after the required repository checks pass. Verify the published privacy controls and native tag identities, then inspect provider diagnostics. Rollback: revert the audience-runtime release; the independent consent controls from PR #247 remain available. Revoke any active SDK before leaving a live integration off. Never publish unrelated GTM draft tags as a rollback or repair.

Primary references reviewed: https://developers.google.com/tag-platform/security/guides/consent and https://developers.facebook.com/documentation/meta-pixel/advanced. Native setup snippets and current dataset options were additionally checked in the authenticated provider interfaces.
