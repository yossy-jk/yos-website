# Website search

The header search loads `/api/search-index` on first use. It combines sitemap-listed static public pages, the existing curated service descriptions, published filesystem/Redis blog content, published case studies, video guides and catalogue landing pages. It does not crawl private routes, include unpublished case study drafts, or index historical financial tools excluded by the current search policy. New static metadata is regenerated during `npm run build` and `npm run dev`; public content follows the existing publication helpers. CDN index refresh is up to one hour.

Matching runs locally after loading the index. Query text is not sent as an API parameter or added to navigation URLs. Ranking uses title, metadata, tags and public body vocabulary; it supports multiple words, fit out/fitout, nonprofit/NFP, selected plurals and single-character typing errors. Visitors can reveal ten more matches at a time. If the full index fails, quick links remain available and a retry is offered.

## Search reporting

Uses the existing YOS GA4 stream, G-XMS2HEWJRH, through the existing analytics helper. No new pixel, advertising integration or database is introduced.

- `view_search_results`: after 1.2 seconds without a query change, once per query per open search. Includes `search_term`, `result_count`, `search_location` (header).
- `select_search_result`: mouse or keyboard result selection. Includes `search_term`, `result_path`, `result_category`, `result_position`, `search_location`.
- Empty searches are not reported. A displayed no-match search has result_count 0. Existing analytics opt-out, Global Privacy Control, production-origin and private-page restrictions apply. Previews do not enter production reports.
- Only the fixed topic vocabulary in `site-search.ts` can be passed in search_term. Unknown words become `[unrecognised]`; contact-pattern searches become `[private search]`. These masked terms are counted but cannot be used to reconstruct the original search. Terms are not contact/enquiry data or a sales conversion.

After publication, check GA4 Events/Realtime for the events. Use an Exploration with the Search term dimension and view_search_results event count for topic demand. For richer reports, GA4 event-scoped custom definitions can be registered for result_path, result_category, search_location and numeric result_count/result_position metrics. Those account-level definitions have not been configured by this code change. Do not claim historical backfill or full coverage: opt-outs, blockers, browser privacy and masking limit measurement.

Primary documentation reviewed 16 December 2026:
- https://developers.google.com/tag-platform/gtagjs/reference/events (view_search_results)
- https://support.google.com/analytics/answer/6366371 (PII restrictions, including search terms)
