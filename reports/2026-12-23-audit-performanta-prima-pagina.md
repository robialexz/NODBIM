# Homepage performance and landing-page audit — 23 December 2026

The owner felt the homepage had become very heavy and asked for an audit and a stronger landing page.

## Performance

Lab medians of three runs, local production builds without Google tags, Chromium on an Apple M4. Phone = 390 × 844, 4× CPU slowdown, 1.6 Mbps, 150 ms latency. No physical phone or Safari was tested.

| Phone                                       | Before animations (`fe33301`) | Animations (`4f75bad`) | This change |
| ------------------------------------------- | ----------------------------- | ---------------------- | ----------- |
| Largest Contentful Paint                    | 0.74 s                        | 0.74 s                 | 0.72 s      |
| Late frames (> 34 ms) in a full-page scroll | 0.6%                          | 22.5%                  | 0%          |
| Main thread busy while scrolling            | 98.6%                         | 96.9%                  | 24.5%       |
| Total Blocking Time                         | 271 ms                        | 313 ms                 | 318 ms      |
| Transferred                                 | 824 KB                        | 839 KB                 | 816 KB      |

Desktop had no late frames in any version; the main thread was busy 34% / 49% / 25% of the scroll.

**Root cause.** Every scroll event redrew the whole 3D model, including when it was off screen. The older, simpler model did the same and just stayed under the limit.

**Changes.** The viewer requests frames only while visible; face colours are computed once and projection allocates less; guide texts load only on guide pages (common script 141 → 118 KB gzip); fonts get a 30-day browser cache. The model canvas was pixel-identical before and after in four settled views.

**Not changed: Google tags.** On the live page they add 713 KB (1,250 KB against 537 KB without them) and about 70 ms of blocking time in the phone test; first paint is unaffected. They load before a cookie choice, in denied consent mode. `gtag.js` for the GA4 ID is downloaded twice. The GTM container holds only a conversion linker and the Google Ads tag. Changing this affects ad measurement, so it needs an owner decision.

## Landing page

On a 390 × 844 phone the page is 18,724 px, about 22 screens. The quote form starts at 15,667 px. The prices start at about 9,500 px, the real anonymised sheets at 10,600 px and the section about the person doing the work at 13,900 px. The model chapters take the first four screens. The HVAC sample is presented twice and the main heading is repeated as a section heading. The hero uses green buttons and the header blue ones.

Proposal, declined by the owner on 23 December 2026 (the page keeps its current structure): hero with starting price and reply time; real sheets; services; price; who does the work; short form. Keep the 3D model but shorten its chapters, and move the Revit workflow, guides and digitalisation detail to their own pages.

Traffic is a separate problem. The 13 December Search Console snapshot recorded 2 indexed pages, 10 clicks in 90 days and no external links. That volume is too small to measure page conversion.
