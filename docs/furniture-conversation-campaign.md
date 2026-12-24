# Furniture conversation campaign review

## Page and owner outcome

Proposed production route: `/furniture/newcastle-maitland`. This is a focused paid-search destination, intentionally noindex/follow and separate from the indexed `/furniture` hub. Publication and ad activation require Joe's review.

The main goal is a qualified human conversation with the YOS team. The page offers an enquiry, telephone link and the existing Clarity Call calendar. Name and email are required; phone, business and brief are optional. No account, payment, floor plan or completed specification is required to start. A phone number is optional because an email conversation can arrange the call.

The page reuses approved DBT and Total Fitouts Google review excerpts with source links. The Cardiff reception photos show completed furniture work supplied and installed by Your Office Furniture for Total Fitouts Newcastle. The DBT scope is table, chairs and joinery in 2025 at Warners Bay. The wider Cardiff workstation stage is not reported as complete. The four existing logos represent relationships across YOS services, not four furniture testimonials. No new claims about size, savings, star totals or client outcomes are added.

Joe also confirmed that the personal furniture service is a value add at no extra charge. The hero, a dedicated guided VIP service section and a matching FAQ now explain that benefit. Furniture, delivery, installation and any separately agreed design/project work remain quoted. Joe further confirmed the purpose of the dedicated furniture project manager: save client time, select suitable items early and aim to reduce overall project cost through established supplier relationships, buying power and fewer layers in the purchasing process. The wording describes YOS as the coordinating point of contact, without claiming to remove YOS’s role or its furniture margin. The consumer benefit is avoiding unnecessary layers of margin and mark-up through a simpler purchasing process, not a guarantee of the lowest price. This is included furniture guidance and coordination, with project-specific pricing and no guaranteed saving. Separate fitout project management and design remain quoted.

## Tracking review

- The shared enquiry form emits `generate_lead` only after `/api/enquiry` returns accepted success, and not for preview responses. `service=Furniture`, `form_name=furniture_conversation` and the fixed `entry_page=/furniture/newcastle-maitland` distinguish this form.
- A synchronous ref lock prevents double submission and duplicate lead events from rapid submit events; a rejected request unlocks retry. The existing server/provider idempotency key remains intact.
- Name, email, phone, company and free-text message go to the existing enquiry inbox path, not analytics. The page path in the notification is preserved without query strings or fragments.
- The existing analytics opt-out, Global Privacy Control and production-origin gates are unchanged. Local and Vercel previews do not load production measurement. Advertising storage, user-data and personalisation consent defaults remain denied.
- `phone_click` is the existing separate intent event. The calendar wrapper emits `booking_open`, not a lead, completed booking or held conversation. No reliable booking-confirmation webhook is assumed.
- API acceptance means the email provider accepted the notification, not proof the team read it, a completed call or a won sale.

## Google Ads launch checklist

Use existing advertiser 112-730-8680 and existing furniture draft, with Newcastle and Maitland presence targeting. Keep the media budget at A$15 average daily and the provisional A$3 maximum CPC, Search Partners/Display/AI Max off. The usual standard Search daily billed limit is A$30 at this unchanged budget; confirm tax treatment and combined account spend before launch.

After the page is approved and production-verified, update the inactive draft's final URL and enquiry sitelink to this route. Do not use a private preview URL as an ad destination. Keep the other source-of-truth YOS case study and space-plan links relevant.

The account's two existing primary goals are contact-page views. Neither is acceptable as the primary enquiry outcome. Confirm the active YOS GA4 property 533947829 (G-XMS2HEWJRH, unless the approved environment override differs), its link to advertiser 112-730-8680, and the actual `generate_lead` event flow. Create an appropriately scoped furniture enquiry key event/import only after applicable approval; do not count the base event and derived event twice. Do not use the old linked property as proof of the active stream. The earlier YOF link request is superseded for this YOS campaign.

Before launch, verify negative keywords, review language/schedule and staff availability, check mobile destinations and policy status, and present final ad copy/goals to Joe. No ads, new pixels, offline uploads, audience lists or new data permissions are activated by this PR.

## Human follow-through

Agree who responds and staffed launch hours before activation, without publishing an unconfirmed response guarantee. Keep a minimal manual record of enquiry source, contact attempt, conversation held, qualified brief, quote, win/loss and actual contribution where available. A completed form is an intermediate step. Success is relevant conversations progressing into profitable furniture projects; click-through rate alone does not justify more spend.

## Rollback

Keep the campaign inactive until the site release and tracking checks pass. The existing `/furniture` hub remains the fallback. Revert this PR through a normal protected change if needed. No production permissions or external integration are required by the landing page itself.
