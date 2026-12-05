# itmaity.com WordPress phase handoff

Status: not started. The `.info` 62-page build is committed and the deploy archive is ready, but the live `.info` site has not been confirmed on the new build yet.

## Where the .com project is

`C:\Users\91639\OneDrive\Documents\ITMAITY-WORDPRESS`

It is outside the current `ITMAITY` workspace. To work on it, add that folder as an additional workspace directory or open a separate session in that folder. Do not edit it from the `.info` repository session.

## What is in the folder

Top-level folders observed read-only on 2026-12-05:

```text
archive
itmaity-backup
itmaity.com-audit
itmaity.in
live
reference
rentobots
screen-recordings
seo
source
video-assets
_scratch
```

Top-level files include:

```text
NEXT_SESSION_2026-12-04.md
MASTER_SEO_CHECKLIST_2026-11-20.md
SEO_TRACKER.md
HANDOFF_2026-11-19.md
MASTER_CONTEXT_PROMPT.md
SEO_report.md
itmaity-seo-research.md
```

There is no `wp-content/themes` at the top level, so the active WordPress install is inside one of the subfolders, probably `live` or `source`. Identify the active install before changing anything.

## Read these first in the .com session

1. `NEXT_SESSION_2026-12-04.md`
2. `MASTER_SEO_CHECKLIST_2026-11-20.md`
3. `SEO_TRACKER.md`
4. `HANDOFF_2026-11-19.md`
5. `MASTER_CONTEXT_PROMPT.md`
6. The active theme's `functions.php`, templates and `style.css`.

Do not edit a file before reading it.

## Gate

Do not start the `.com` edits until:

- The `.info` 62-page build is live and the field pages, `/about/`, the case-study hub and the new hubs return 200.
- The `.info` sitemap is 62 URLs on the live host.
- The owner confirms which `.com` pages are the national primaries.
- The active WordPress install and theme are identified.

If the `.info` deploy is delayed, the `.com` session can still do a read-only audit. It should not edit the theme until the gate is met.

## First audit tasks

- Identify the active WordPress root, theme and plugins.
- List every page, post, product and case study with its URL and current title.
- Check the national primary mapping: `.com` keeps the national commercial terms, `.info` keeps the local and field terms.
- Check for CCTV pages on `.com`. The no-CCTV rule applies to `.com`.
- Check titles, descriptions, H1s, canonicals and JSON-LD.
- Check the case-study inventory and whether the client approvals in `CONTENT_APPROVALS.md` cover the .com pages.
- Check internal links from services to case studies and products.
- Check WordPress performance: plugins, render-blocking assets, image sizes and caching.
- Check the `.com` sitemap and `robots.txt`.
- Check Search Console for the `.com` pages that should receive the `.in` redirects.

## Rules

- No fake reviews, ratings, awards, founding dates, prices, job counts, client results or timelines.
- No CCTV promotion on `.com`.
- No national head-term page on `.info`.
- No duplicate page with a different city or a different domain.
- No `.info` reciprocal link block on every `.com` page. Use contextual links only.
- Do not publish TaskFlow or Calling CRM demo credentials.
- Do not touch DNS, the `.in` redirect or the `.info` deploy from the `.com` session.

## Suggested first deliverable

A written audit with:

- The active install path and theme.
- The page inventory and the national primary map.
- The top ten pages to fix, with the reason for each.
- The pages that should link to `.info` and the pages that should receive the `.in` redirects.
- A performance baseline measured against a local or staging copy, not a live Lighthouse burst.

Do not start a redesign before that audit is reviewed.
