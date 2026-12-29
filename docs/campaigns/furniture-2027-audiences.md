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
