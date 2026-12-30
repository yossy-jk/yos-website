# Furniture 2027 visitor audiences, prepared for review

Status: proposed rules only. No audience, pixel, advertising consent setting or live campaign has been changed by this branch.

Keep Meta and Google visitors in separate audiences. Audience membership does not itself prove a qualified lead. No guaranteed audience delivery or minimum audience size is assumed.

## Meta audience

Name: YOS Furniture 2027, Meta ad visitors, 30 days.
Destination: /furniture/newcastle-maitland with utm_source=meta, utm_medium=paid_social, utm_campaign=furniture_2027.
Rule: an advertising-consented, platform-supported campaign visit event for that exact campaign. Confirm the Meta dataset and account before implementation. Do not include organic visitors or all website visitors by default.
Exclude accepted furniture enquiries where the corresponding consented event is available. A calendar click is not an enquiry or completed booking.

## Google audience

Name: YOS Furniture 2027, Google ad visitors, 30 days.
Use the actual linked Google Ads campaign identity and GA4 session campaign/source criteria, not the presence of a query parameter alone. Preserve existing auto-tagging. Do not change the live campaign URLs or tracking templates as part of this preview.
Exclude accepted furniture enquiries where the consented corresponding event is available. Do not count button clicks as confirmed enquiries.

## Consent and verification prerequisites

The existing GoogleAnalytics component denies ad_storage, ad_user_data and ad_personalization, and disables Google signals and personalisation signals. AnalyticsConsent updates analytics_storage only. An analytics acceptance must not be repurposed as advertising consent.

Before collection: provide a separate optional advertising consent choice, explain Meta and Google advertising purposes and withdrawal in the privacy notice, verify the correct Ads, GA4, GTM and Meta dataset accounts, inspect actual GTM tags for duplication, and test both acceptance and rejection. Decline or withdrawal must stop advertising collection. No email, phone, name, free-text brief or project selection goes into audience events. No retrospective identification or backfill of anonymous browsing.

Use a fixed allowlisted campaign marker if a campaign event is needed. Do not store or forward raw query strings, fragments or personal information. Campaign markers indicate acquisition context, not verified advertising attribution on their own.

Validate one event per eligible visit, consent changes, enquiry exclusion and absence of events on previews. Only then create the separate provider audiences and verify membership diagnostics. Retargeting ad activation and any Meta budget are separate decisions; this branch does not change the Google budget or launch Meta ads.

## Consent controls preparation, 30 December 2026

The separate consent preview adds versioned local browser preferences, independent provider choices, 180-day expiry, missing/invalid record denial, Global Privacy Control override, same-page withdrawal and cross-tab withdrawal. Analytics opt-out remains separate and unchanged. Preferences contain only version, savedAt and two booleans. Neither advertising integration is activated. The UI and privacy policy state that these preference controls do not activate provider advertising collection. A complete claim about all deployed tags requires the separate GTM review.

No Meta pixel ID is guessed or added. No Google personalisation grant or Google signals is enabled. No provider audience, customer list or retargeting campaign is created by this code. Preview choices do not carry to the production origin.

Before activation, the correct GTM container must be inspected for all existing ad tags and duplicate loaders. Google recommends a GTM consent template with setDefaultConsentState and updateConsentState, not treating queued gtag updates as the entire GTM enforcement mechanism. The existing Google loader is unchanged; the preview never grants advertising consent. Future provider integration must load and send only after its own permission, honour private-route exclusions and GPC, and stop collection on expiry and withdrawal. Meta account, dataset and actual deployed pixel behaviour remain unverified pending sign-in.

Verification includes synthetic expiry/malformed record tests, independent choices, GPC, blocked storage, same-page and cross-tab revocation, and mobile/desktop accessibility. No real visitor events or enquiries are used in these tests.

Primary reference: https://developers.google.com/tag-platform/security/guides/consent (reviewed 30 December 2026). Meta developer consent documentation could not be fetched in this session and must be verified during dataset qualification. Do not describe the provider integration as complete.

The current Google loader is mounted inside OptionalAnalytics. Before future activation, separate the advertising-loader gate from analytics permission so an advertising choice cannot override an analytics opt-out, and an analytics choice cannot imply advertising permission. Check browser requests and provider diagnostics rather than relying on preferences alone.

## Compact first-visit notice, review revision

The notice offers equally prominent Accept all and Reject optional actions, plus Manage choices and an accessible close button. Closing or managing the notice acknowledges only that the notice was seen; it never grants advertising permission. Explicit Accept all records analytics plus Google and Meta choices; Reject optional denies all three. Existing analytics opt-out behaviour is retained until a visitor makes a choice, and GPC remains overriding. No provider is activated by this revision.

The owner requested automatic analytics and advertising. Automatic advertising permission has not been implemented or represented as compliant merely because a popup is shown. The proposed review version uses explicit advertising choices. Any alternative opt-out approach requires assessment of actual data flows, applicable visitor jurisdictions and provider policies before implementation. Google requires prior consent for personalised advertising for EEA, UK and Swiss users. OAIC guidance says notice alone does not establish consent.

References: https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/consent-to-the-handling-of-personal-information and https://www.google.com/about/company/user-consent-policy-help/ (reviewed 30 December 2026).
