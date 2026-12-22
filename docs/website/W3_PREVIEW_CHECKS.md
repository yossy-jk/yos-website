# W3 preview protocol output

Authenticated GET results from the Vercel preview. No authentication headers or cookies are recorded. Preview is globally noindexed by design. Application commit tested: 4ea60f5. Later documentation/test-helper changes do not alter the application payload.

| Path | Accept | Status | Content-Type | Vary | X-Robots-Tag | CDN cache |
| --- | --- | --- | --- | --- | --- | --- |
| /tenant-rep | text/html | 200 | text/html; charset=utf-8 | rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept | noindex, nofollow | PRERENDER |
| /tenant-rep | text/markdown | 200 | text/markdown; charset=utf-8 | Accept, Accept | noindex, nofollow | MISS |
| /tenant-rep.md | */* | 200 | text/markdown; charset=utf-8 | Accept, Accept | noindex | HIT |
| /not-a-page.md | */* | 404 | text/plain;charset=UTF-8 | Accept, Accept | noindex, nofollow |  |
| /tenant-rep | text/html,text/markdown;q=0.5 | 200 | text/html; charset=utf-8 | rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept | noindex, nofollow | HIT |
| /tenant-rep | text/markdown;q=0 | 200 | text/html; charset=utf-8 | rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept | noindex, nofollow | HIT |
| /tenant-rep | text/html | 200 | text/html; charset=utf-8 | rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept | noindex, nofollow | HIT |

Aliases include an HTML canonical Link header. Full exact headers are in W3_PREVIEW_PROTOCOL.json. Noindex on this preview is intentional and must not be removed for testing.
