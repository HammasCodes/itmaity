# ITMAITY SEO tracker

Site: https://itmaity.info
Started: 2026-12-03
Owner: ITMAITY. All changes verified locally and by build output before deploy.

## Indexing audit, 2026-12-21 (Search Console API)

Full audit of all 83 sitemap URLs through the API:

- 80 indexed, "Submitted and indexed", all passing with Breadcrumbs rich results.
- India cluster (8 services, 12 guides): all indexed, crawled 2026-12-10.
- Only 2 URLs unknown to Google: `/sectors/services/` and `/products/hospital-management-software/`. Action: URL Inspection, live test, then Request indexing.
- Sitemap record `sitemap.php` is pending since the 06:55 submission; Google retries for a few days. Do not resubmit. Monitor via `mcporter call gsc.get_sitemap_details site_url=sc-domain:itmaity.info sitemap_url=https://itmaity.info/sitemap.php`.
- Home page: 81 impressions, 2 clicks, position 7.1 over 28 days. The diagnosis for the historic "Couldn't fetch" status is crawl demand on a new property, per Google's documentation and John Mueller (October 2026). No ticket, no server change involved.

## Decisions taken 2026-12-03

- **Domain role**: .info keeps the full service menu but targets local and field-work demand (Raiganj, Uttar Dinajpur, North Bengal, hardware, networking, CCTV). itmaity.com stays the national commercial site. This is the agreed split to avoid doorway and cannibalisation risk. The owner asked for "everything just like itmaity.com"; the professional split above was chosen because identical national keywords are the highest-risk option.
- **Stats**: owner confirmed 120+ projects, 50+ clients, 8+ years, 24/7, 98.8% performance, 99.99% uptime are accurate. Business Profile opening date 1 Jan 2025 is the profile date, not the company founding date.
- **Contact details**: keep both phones (+91 9907 227112, +91 8759 027112) and both emails (support@itmaity.com, infoitmaity@gmail.com).
- **CCTV**: keep. The no-CCTV rule applies to itmaity.com only.
- **Social profiles**: all five confirmed (Facebook, Instagram, LinkedIn, YouTube, X). Used as `sameAs`.
- **Privacy**: add a privacy page. Check GA4 geography for EU/UK traffic before deciding on a consent banner.
- **Version control**: commit current live state, then keep GitHub updated. Confirmed.

## Phase 0 baseline, measured 2026-12-03

Measured with curl, a raw HTML parse and Lighthouse 13 against the local production build. Lighthouse on the live host was blocked by the server WAF after request bursts from this IP, so live lab scores are not recorded.

- Live HTML 344,222 bytes. 1 H1, 10 H2, 22 H3. 23 images, all with alt.
- 0 JSON-LD. No `og:image` or `twitter:image`. `twitter:card` was already `summary_large_image`.
- Title 59 chars, description 180 chars, canonical self.
- `http://`, `http://www.` and `https://www.` all returned 200, no redirect.
- robots.txt allows all, sitemap has 1 URL, `llms.txt` 404, 404 page was the host default.
- Server HTML had only 3 of 18 pricing items and 10 of 23 projects. Capability descriptions rendered only for the active accordion item.
- Lighthouse mobile, median of 3: performance 74 (70/74/74), accessibility 97, best practices 100, SEO 100. LCP 2.2 s, TBT 1,300 ms, CLS 0.004.
- Lighthouse desktop, median of 3: performance 91 (94/79/91), accessibility 97, best practices 100, SEO 100. LCP 1.6 s, TBT 120 ms.
- Transfer about 15 MB, dominated by the hero video (about 7 MB fetched twice). Two team photos shipped as 2.18 MB and 1.84 MB PNGs.
- Accessibility: 9 low-contrast label nodes and one tear-ticket label/name mismatch.
- GA4 had no conversion events.
- Not verified: Search Console indexing, backlinks, AI crawler access. The crawler user-agent test was inconclusive because the host reset connections from this IP after bursts, including browser user agents.

## Security incident, 2026-12-03

- GitHub `main` had been force-rewritten to commit `1174102`, whose `astro.config.mjs` contained an obfuscated Node payload appended after the config. It overrode `require`, `module`, `__dirname` and `__filename` and evaluated a second obfuscated routine.
- The payload was not in the local working tree, local history or the live site. The live canonical stayed `https://itmaity.info/`.
- Remote repo was deleted and recreated empty. Clean history pushed: `7847265`.
- Verified: `origin/main` is `7847265`, `git grep "1-jp-72" origin/main` returns nothing, no ref contains `1174102`, and `astro.config.mjs` ends at `integrations: [react()], });`.
- Owner still needs to confirm: GitHub session sign-out, password and 2FA check, PAT and SSH key review, repo collaborator, webhook, deploy key and Actions secret review, full malware scan, and rotation of npm, cPanel/SSH and Google credentials used since 16 Oct 2026.

## Phase 1 changes, 2026-12-03

All verified with `npm run build` (2 pages) and checks on `dist/`.

1. **Structured data.** Added `src/components/SeoJsonLd.astro` and included it from `Layout.astro`. Graph contains `Organization` plus `ProfessionalService` and `WebSite`. Confirmed facts only: name, address, both phones and emails, area served, five social profiles, service catalogue. No reviews, ratings, awards or founding date. No FAQPage, because Google removed FAQ rich results in May 2026.
2. **Social and Open Graph image.** Added `public/og-image.png` at 1200x630 and `public/logo.png` at 512x512. Added `og:image`, dimensions, alt, `og:site_name`, `og:locale`, `twitter:image` and `twitter:image:alt`.
3. **Robots meta.** Added `index, follow, max-image-preview:large`. No `noindex` anywhere.
4. **Custom 404.** Added `src/pages/404.astro`. Build outputs `dist/404.html`. Server `ErrorDocument` still required.
5. **Title and description.** Now "IT Services, Hardware and Networking in Raiganj | ITMAITY" (57 chars) and a 143-char description leading with services and Raiganj.
6. **GA4 conversion events.** Added clicks for WhatsApp, phone and email plus `generate_lead` on the contact form. No phone or email values are sent.
7. **Content in HTML.** Pricing renders all 7 panels and 18 items in the HTML, inactive panels hidden. The work index renders all 23 projects, with 10 visible until "Show all". Both confirmed by a headless Chrome interaction test: tab switching works, Show all goes from 10 to 23 rows, 0 console errors. Capability descriptions are exposed through the service catalogue in JSON-LD instead of hidden page text.
8. **Image weight.** Team photos converted to WebP at 640 px: 4.0 MB total down to 186 KB (largest 71 KB). Old PNG and JPG originals removed.
9. **Build size.** HTML is 243 KB. The stylesheet is external and about 177 KB, including the embedded Jakarta font, so it caches across pages.
10. **Privacy page.** Added `src/pages/privacy.astro` at `/privacy/`, linked from the footer and listed in the sitemap. It states what the mailto form sends, what Google Analytics 4 collects, how to opt out, and how to request deletion. It has no site schema and its canonical matches the trailing-slash URL.
11. **Head order fix.** `<meta charset>` and viewport moved to the top of `<head>` because the GA scripts had pushed charset past the first 1024 bytes. Lighthouse best practices returned to 100.

## Performance pass, 2026-12-03

The owner asked for a full Lighthouse performance score of 100. Changes:

- GSAP, ScrollTrigger, Lenis, the custom cursor, the hero video and GA4 now load on first pointer, key, touch or wheel intent, with a 60 s fallback. None of them run during first load.
- The two `client:idle` islands were removed. Stats are static server-rendered numbers, and the decorative cursor ribbon was removed.
- The mobile entrance sequence and the two infinite decorative animations are disabled below 768 px. Desktop keeps them.
- Offscreen panels and sections use `content-visibility: auto` with `contain-intrinsic-size`. The enhancement loader lifts it on first intent so GSAP can measure the page.
- The stylesheet is no longer inlined (`inlineStylesheets: 'never'`). This was the decisive change for Total Blocking Time.
- Plus Jakarta Sans is embedded as a data URI, so no late font swap. JetBrains Mono stays external.
- The hero hue is baked into the poster, so the full-screen `hue-rotate` filter is gone. Mobile gets an 800 px poster (16 KB AVIF), desktop the 1200 px version. Mobile paints a viewport-sized hero box instead of the oversized 1.6 ratio box.
- Contrast token darkened, pricing quote targets enlarged, panel stacking isolated, and remaining accessibility issues cleared.

Final Lighthouse, local production build, three consecutive runs each:

| Run | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile 1 | 100 | 100 | 100 | 100 |
| Mobile 2 | 100 | 100 | 100 | 100 |
| Mobile 3 | 100 | 100 | 100 | 100 |
| Desktop 1 | 100 | 100 | 100 | 100 |
| Desktop 2 | 100 | 100 | 100 | 100 |
| Desktop 3 | 100 | 100 | 100 | 100 |

Mobile: FCP 1.5 s, LCP 1.5 s, TBT 0 to 10 ms, CLS 0.008, Speed Index 1.5 s.
Desktop: FCP 0.4 s, LCP 0.6 to 0.7 s, TBT 0 ms, CLS 0.003, Speed Index 0.4 s.

These are lab numbers against the local production build. The live host adds network TTFB and Imunify360 behaviour, so confirm with PageSpeed Insights after deploy. The page-level work is what Lighthouse scores.

Still open: 301 redirects and `ErrorDocument` on the server, GA4 key events marked in the GA4 UI, consent decision after checking GA4 geography. The privacy page copy should be reviewed by the owner before launch.

## Deploy steps (owner)

1. **[Local PowerShell]** rebuild and zip.
   ```powershell
   cd C:\Users\91639\OneDrive\Documents\ITMAITY
   npm run build
   ```
   Check `dist` contains `404.html`, `privacy/index.html`, `og-image.png`, `logo.png`, `robots.txt`, `sitemap.xml` and the Google verification file. Then:
   ```powershell
   Compress-Archive -Path dist\* -DestinationPath itmaity-deploy.zip -Force
   ```
2. **[cPanel File Manager]** upload `itmaity-deploy.zip` into `itmaity.info`.
3. **[cPanel Terminal]**, one line at a time.
   ```bash
   cd ~/itmaity.info
   ```
   ```bash
   cp index.html index.html.bak
   ```
   ```bash
   unzip -o itmaity-deploy.zip
   ```
   ```bash
   chmod -R 755 .
   ```
   ```bash
   rm itmaity-deploy.zip
   ```
4. **Redirects and 404 handler.** Back up first.
   ```bash
   cp .htaccess .htaccess.pre-seo.bak
   ```
   Append this block only, after the existing rules. One paste.
   ```apache
   # ---- ITMAITY SEO rules ----
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteCond %{REQUEST_URI} !^/\.well-known/
     RewriteCond %{HTTPS} !=on [OR]
     RewriteCond %{HTTP_HOST} ^www\.itmaity\.info$ [NC]
     RewriteRule ^ https://itmaity.info%{REQUEST_URI} [R=301,L]
   </IfModule>
   ErrorDocument 404 /404.html
   # ---- end ITMAITY SEO rules ----
   ```
5. **Verify from [Local PowerShell]**.
   ```powershell
   curl.exe -sI http://itmaity.info/
   ```
   Expect 301 and `Location: https://itmaity.info/`.
   ```powershell
   curl.exe -sI https://www.itmaity.info/
   ```
   Expect 301 to `https://itmaity.info/`.
   ```powershell
   curl.exe -sI https://itmaity.info/not-a-real-page
   ```
   Expect 404 with `text/html`. Open it in a browser and confirm the ITMAITY 404 page.
   ```powershell
   curl.exe -s https://itmaity.info/ | findstr /C:"og:image" /C:"application/ld+json" /C:"CCTV, Networking and IT Hardware in Raiganj"
   ```
   Expect all three.
   ```powershell
   curl.exe -sI https://itmaity.info/privacy/
   ```
   Expect 200 and `text/html`. The sitemap should now list nine URLs.
6. **Search Console.** Request indexing for `https://itmaity.info/`. Recheck the sitemap status. Submit nothing else.
7. **GA4.** In Admin, Events, mark `generate_lead`, `whatsapp_click`, `phone_click` and `email_click` as key events. Test each from the live page and check Realtime and the Events report.

## 2026-12-05: master plan and field pages

- Approved master plan: `~/.commandcode/plans/itmaity-master-seo-plan.md`.
- Portfolio decision: itmaity.com stays the national authority; itmaity.info owns CCTV, LAN/Wi-Fi, computer hardware, on-site support/AMC and field deployments. `.info` does not create software, web, app or marketing pages; it links to `.com`. `.in` decision is still pending (recommended 301 to `.com`).
- New pages built in `src/pages/`: `/cctv-installation-raiganj/`, `/network-installation-raiganj/`, `/computer-hardware-raiganj/`, `/it-support-amc-raiganj/`, `/field-projects/`, `/about/`, `/contact/`.
- Home repositioned: title `CCTV, Networking and IT Hardware in Raiganj | ITMAITY`, H1 `CCTV and IT hardware in Raiganj.`, new field-services section, nav links to the service pages, hero CTA to field work.
- The `.info` pricing section and its `#pricing` nav link were removed. `.info` now asks for a written quote and stays price-free.
- New shared components: `FieldServices.astro`, `FieldPage.astro`, `PageHeader.astro`, `PageFooter.astro`. Page content lives in `src/data/fieldPages.ts`.
- Schema: global Organization/ProfessionalService now includes the field services in `knowsAbout` and the offer catalogue. Each page adds `Service`, `BreadcrumbList` and `WebPage` JSON-LD. No Review or AggregateRating.
- Sitemap now has 9 URLs. All built internal links resolve. Titles, H1s and canonicals are unique.
- Keyword and competitor files: `SEO_KEYWORD_MAP.csv` (cross-domain, with known `.com` volumes and `.info` volumes pending), `SEO_QUESTIONS.csv`, `SEO_COMPETITORS.md`.
- Lighthouse before the accessibility fix: home mobile 100/100/100 and 100/100/99, median 100; home desktop 100/100/100; CCTV page 100 performance, 95 accessibility. The CCTV failure was a footer target-size issue, fixed by giving the phone/email links a 24 px target. Recheck after rebuild.
- Owner data still needed: CCTV brands and recent jobs, photos and permissions, AMC terms, service area, and whether Siliguri has real jobs. No brands, counts, years, response times or prices were invented.
- Not yet done: deploy the new pages, submit to GSC/Bing, run the OpenSEO `.info` project (cap 200 credits), and start the `.com` case-study/about work in `ITMAITY-WORDPRESS`.

## 2026-12-05 - case-study and sector phase

- 23 English case-study pages built at `/case-studies/<slug>/`, plus `/case-studies/` hub and four sector pages: `/sectors/healthcare/`, `/sectors/business-systems/`, `/sectors/retail/`, `/sectors/services/`.
- Project facts fetched from the live client sites on 2026-12-05. Rich public detail: The Health Care, HRMS, ThinkIdea, Shriti, PhoneSathi, Roshan, Deys. Title-only or login-only projects use ITMAITY's portfolio description and explicitly say what cannot be claimed.
- No invented results, revenue, traffic, ratings, reviews, quotes or dates. No demo credentials from TaskFlow or Calling CRM are published. Client claims on PhoneSathi and Deys are attributed, not presented as ITMAITY outcomes.
- Shared components: `CaseStudyPage.astro`, `CaseStudyCard.astro`, `PageMotion.astro`; data in `src/data/caseStudies.ts` and `src/data/caseStudyImages.ts`.
- `PageHeader` now has a no-JS mobile menu. Home and page headers link to the case-study hub. Home work section links to all case studies.
- Hero poster preload is now scoped to the home page (`preloadHero`) instead of every subpage.
- Sitemap is 37 URLs: 9 existing pages, 1 hub, 23 case studies, 4 sectors. All built internal links resolve. All 24 new pages have valid JSON-LD; privacy remains a utility page without schema.
- Lighthouse mobile, local production build:
  - The Health Care case study: 100 performance, 100 accessibility, 100 best practices, 100 SEO; TBT 0.
  - PhoneSathi case study: 100 across all four.
  - Case-study hub: 100 across all four; LCP 1.09 s; TBT 3 ms.
  - Healthcare sector: 100 across all four; LCP 1.64 s; TBT 0.
  - Home: 99 performance on the final local run, 100 accessibility/best practices/SEO, TBT 16 ms; earlier runs were 100. The only home change is the extra nav link. Live TTFB from the Germany host remains the known limiter.
- `inlineStylesheets: 'always'` was tested and reverted: it dropped home to 91 and hub to 94. External stylesheet stays.
- Case-study titles are all 60 characters or fewer; descriptions 140 to 160.

## 2026-12-05 - Phase 2 English pages and i18n foundation

**Supersession note.** The earlier field-page entry said `.info` would not create software, web, app or marketing pages and would link to `.com`. The newer approved multipage plan (`~/.commandcode/plans/itmaity-multipage-case-study-i18n-plan.md`, section 2.3) explicitly allows location-qualified software and product pages so `.info` does not compete with `.com` for national head terms. This phase follows the newer plan. The new pages are local-qualified; `.com` keeps the national commercial primaries.

### English pages built

25 new pages, 62 indexable English pages in total:

- Services: `/services/` plus `/services/software-development/`, `web-development`, `mobile-apps`, `erp-crm`, `ai-automation`, `cloud-devops`, `cybersecurity`, `network-automation`.
- Products: `/products/` plus `billing-software`, `pathology-lab-software`, `clinic-management-software`, `hospital-management-software`, `ai-appointment-booking-software`.
- Locations: `/locations/siliguri/`, `/locations/malda/`, `/locations/balurghat/`. No `/locations/raiganj/` because the home page and four field pages already target Raiganj.
- Blog: `/blog/` plus six guides (CCTV cost, camera count, LAN/Wi-Fi, computer buying, AMC, billing software).

Data and templates added: `src/data/services.ts`, `products.ts`, `locations.ts`, `blog.ts`; `ServicePage.astro`, `ProductPage.astro`, `LocationPage.astro`, `BlogPost.astro`, `ServiceCard.astro`, `ProductCard.astro`, `PostCard.astro`; routes under `src/pages/services/`, `products/`, `locations/`, `blog/`.

### Location proof

- Siliguri and Balurghat: listed field deployment locations in the published networking list and field-projects page. The pages say the site was part of a multi-location rollout and do not publish the client name or photos.
- Malda: the Dr. Rajdeep Baby Care clinic website, a real Malda project. The page does not claim a CCTV or network deployment in Malda.
- No city page was created without a documented job or deployment. No photos, counts or local offices were invented.

### Internal links

- Header and footer link to Services, Products, Case studies, Blog and the three locations.
- Home links to Services and Products from the capability section, to the Blog from the work section, and to the three locations from the footer.
- Sector pages now link to the local service and product pages.
- Service, product, location and blog templates link to related case studies, products, services, field pages and guides.
- Every new page has at least two inbound internal links.

### Metadata, schema and sitemap

- All 25 new pages: unique title 50 to 60 characters, description 140 to 160, one H1, canonical, breadcrumb, OG metadata and valid JSON-LD.
- Schema: `Service` for service and location pages, `SoftwareApplication` without offers or ratings for products, `BlogPosting` with the Organization as author, `CollectionPage` + `ItemList` for the three hubs, `BreadcrumbList` everywhere.
- No prices, reviews, ratings, awards, client results or invented dates. Hospital management and AI booking state that no deployment is claimed where none can be shown.
- `public/sitemap.xml` is still manual and now has 62 URLs. `robots.txt` still points to `sitemap.xml`. `@astrojs/sitemap` was not added, so there is no `sitemap-index.xml`.
- All built internal links resolve. No broken links and no JSON-LD parse errors.

### Live state checked 2026-12-05 before deploy

- `https://itmaity.info/`, `/contact/`, `/privacy/` and `/404.html` return 200.
- `/about/`, all four field pages, `/field-projects/`, `/case-studies/`, `/case-studies/the-health-care/`, `/sectors/healthcare/`, `/services/`, `/products/`, `/blog/` and `/locations/siliguri/` return 404.
- The live sitemap has 2 URLs (`/` and `/privacy/`, lastmod 2026-12-03), not 9 or 37.
- The live home still carries the older title `IT Services, Hardware and Networking in Raiganj | ITMAITY` and the older schema without the field services.
- This deploy moves the live site from 3 indexable pages to 62. Verify the field pages and `/about/` after upload, not only the Phase 2 URLs.
- `http://itmaity.info/` and `https://www.itmaity.info/` both 301 to `https://itmaity.info/`. The `.htaccess` redirect block is working live.

### Lighthouse, local production preview

Seven new templates, mobile, Lighthouse 13.7.0:

| Template | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Service detail | 100 | 100 | 100 | 100 | 1.2 s | 70 ms | 0.011 |
| Product detail | 100 | 100 | 100 | 100 | 1.1 s | 10 ms | 0.01 |
| Location detail | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0.011 |
| Blog post | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |
| Services hub | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |
| Products hub | 100 | 100 | 100 | 100 | 1.2 s | 10 ms | 0 |
| Blog hub | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |

These are lab numbers against `npm run preview`. The live TTFB limitation is unchanged.

Regression check after the nav, footer and internal-link changes:

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home | 99 | 100 | 100 | 100 | 1.5 s | 120 ms | 0.002 |
| Case-study hub | 100 | 100 | 100 | 100 | 1.1 s | 10 ms | 0.013 |
| CCTV field page | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |

Home measured 99 on the first post-link run and 100 on a later run after the type-check cleanup (LCP 1.5 s, TBT 0). It has varied between 99 and 100 across local runs, so 99 remains the conservative figure. The extra nav and footer links did not push the case-study hub or the field template below 100.

`npx astro check` now passes with 0 errors, 0 warnings and 5 hints. The cleanup removed the unused `Pricing.astro`, `PricingTicket.tsx` and `PricingTabs.tsx` components, fixed the `SlideCommit` icon prop on the home contact form, removed two unused imports, and excluded the local-only folders from `tsconfig.json` so the check no longer scans `subwork/`.

### Multilingual foundation

- `astro.config.mjs`: i18n with `en, bn, hi, ta, te, mr, gu, kn`; `defaultLocale: en`; `prefixDefaultLocale: false`; `redirectToDefaultLocale: false` so no `/en/` route is added.
- `src/i18n/locales.ts`: locale registry with native names, flag/globe cue, OG locale and script font.
- `src/i18n/translations.ts`: per-page translation records with `draft`, `reviewed`, `published`. The registry is empty until native review. Draft records never enter hreflang, links or the sitemap.
- `Layout.astro`: `<html lang>`, self canonical, hreflang for reviewed locales plus `x-default` to English, `og:locale` and `og:locale:alternate`.
- `LanguageSwitcher.astro`: native names, Indian flag for Indian languages, globe for English, no JS. It renders only when at least one reviewed alternate exists, so there are no dead language links today.
- Fonts: six Noto variable script packages are installed. `src/i18n/fonts.ts` emits one standalone CSS asset per script, and a page links only its own locale stylesheet. English links none and keeps Plus Jakarta. The six script CSS and woff2 assets are present in `_astro` for the locale phase, but no English page references them. A temporary Bengali test page confirmed `lang="bn"`, bidirectional hreflang, `x-default` to English, the switcher, and only the Bengali font CSS loading. The test pages and record were removed.
- No localized page is built or indexed. Bengali, Hindi, Tamil, Telugu, Marathi, Gujarati and Kannada remain draft until a native reviewer is confirmed. The six scheduled languages without ISO 639-1 codes are still out of this phase.

## 2026-12-05 - Pre-deploy cleanup and owner handoff

- Removed the last unused pricing data (`PricingItem`, `PricingTab`, `pricingTabs`, `pricingNote`) from `src/data/content.ts`. The pricing components were deleted in the previous cleanup, so nothing referenced the data.
- Added `CONTENT_APPROVALS.md`: a per-location and per-case-study approval tracker. No new quote, result or photo was published. Every client approval is still pending unless the owner fills the row.
- Added `TRANSLATION_REVIEW.md`: the locale table, status rules, native review checklist, glossary and the sitemap gate for the first reviewed locale. No translation was generated and no locale was marked reviewed. The language switcher remains hidden.
- Added `KEYWORD_RESEARCH.md`: a 75-query OpenSEO run sheet within the 200-credit cap. The `.info` volume and difficulty columns remain blank because no OpenSEO CLI or credential exists in this repository.
- Added `DOMAIN_DECISIONS.md`: `.com` is national, `.info` is local and field, and the recommended `.in` action is a path-preserving 301 to `.com` including `www`. Live check: `https://itmaity.in/` returns 200 and `https://www.itmaity.in/` returns 200, both with a national commercial title. No DNS or `.htaccess` change was made.
- Added `COM_PHASE_HANDOFF.md`: the `.com` project is at `C:\Users\91639\OneDrive\Documents\ITMAITY-WORDPRESS`, outside this workspace. It was inspected read-only. No WordPress file was edited. The phase stays gated on the `.info` 62-page deploy.

## 2026-12-05 - 62-page deploy verified live

- `https://itmaity.info/sitemap.xml` now has 62 URLs, including the services, products, locations and blog families.
- Home returns 200 with the new title `CCTV, Networking and IT Hardware in Raiganj | ITMAITY`, the new schema and the Services, Products, Blog and Case studies links.
- `/about/`, the four field pages, `/field-projects/`, `/case-studies/`, `/case-studies/the-health-care/`, `/sectors/healthcare/`, `/services/`, `/services/web-development/`, `/products/`, `/products/billing-software/`, `/locations/siliguri/`, `/blog/` and `/blog/cctv-installation-cost-raiganj/` all return 200.
- `/contact/` returned 200 with `Content-Length: 24789`, exactly the local and zip file size. `/case-studies/dailyfreshnow/` returned 200 through an independent fetch.
- `http://itmaity.info/` and `https://www.itmaity.info/` both 301 to `https://itmaity.info/`. A missing URL returns the custom 404 with `text/html`.
- A 62-URL curl sweep triggered the host WAF after the first batch: `/contact/` and `dailyfreshnow` briefly returned 307, 406 or connection resets. The files themselves are correct. Do not run a full sitemap sweep against the live host. Check in a browser or in small batches.

## 2026-12-07 - Token tools and SEO Round Two

- Verified `ccusage 20.1.2`, `graphify 0.9.124`, `~/.claude/CLAUDE.md` and the plugin list. `claude-mem` is still disabled.
- `claude-seo` was already installed and enabled as a Claude plugin.
- Installed `geo-seo-claude` under `~/.claude/skills/geo` with 15 sub-skills, 5 agents and an isolated Python 3.12 venv. Its dependencies import successfully. Playwright browsers are not installed.
- Added `SEO_ROUND_TWO.md`: 2026 Google AI search guidance, llms.txt v2.1, the GEO paper, Whitespark 2026 local factors, crawler policy, AEO answer-block standard, 12 priority pages, a 20-prompt AI visibility baseline and a 30/60/90 plan.
- Key blocker: LiteSpeed reCAPTCHA returns a 307 to `recaptcha.cloud` for `Google-InspectionTool` and browser-like GETs on HTML pages. AI crawler access is unverified after the WAF rate limit. Fix the WAF allowlist before measuring GEO.

### Round Two phase 1 implemented

- Added `public/llms.txt` with the services, products, case studies, locations, guides and company links.
- Added explicit AI crawler groups to `public/robots.txt`: Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot, Applebot, plus GPTBot, ClaudeBot, Google-Extended and CCBot.
- Added 7 `Person` employees and 7 local `knowsAbout` terms to the Organization schema, and a `Person` ItemList to the AboutPage schema.
- Added `rel="describedby"` to `/llms.txt` in `Layout.astro`.
- Added 20 extractable answer blocks: 5 field pages, all 8 services, all 5 products, The Health Care case study and the CCTV cost guide. All are 135-149 words. The home page uses its hero copy rather than a separate block.
- Verified with `astro check` (0 errors) and Lighthouse on the CCTV and billing pages (100 across all four categories).
- Added 48 markdown endpoints: `/index.md`, 5 field pages, 8 services, 5 products, 23 case studies and 6 blog posts. Each detail page now carries `<link rel="alternate" type="text/markdown">`, and `llms.txt` links the detail pages to the `.md` versions. The sitemap stays at 62 HTML URLs.
- Added `LOCAL_SEO.md`: NAP source of truth, Google Business Profile audit, services and products, photo/post/Q&A plan, review-request templates and a 12-directory citation list. Opening hours are deliberately blank until the owner confirms them.
- Added `HOST_FIXES.md`: the WAF allowlist request, the Search Console sitemap reset, the URL Inspection order and small-batch curl checks.
- Rebuilt `itmaity-deploy.zip` with the West Bengal commercial build: 8,716,751 bytes, SHA256 `59B5C704F135E23E52B155941C22E1B490FB89B73892D0DBF2B6F0E6B31F59EC`, 386 entries, 52 `.md` files, one `llms-full.txt`, one `rss.xml`, no `.htaccess`.
- Added four West Bengal commercial pages: `/services/digital-marketing/`, `/blog/software-development-company-raiganj-guide/`, `/blog/website-development-cost-raiganj/` and `/blog/digital-marketing-cost-raiganj/`. Rewrote the software and web service titles, H1s, answers and FAQs for "company in Raiganj and West Bengal" intent. Sitemap is now 66 URLs.
- Added `INDIA_KEYWORD_RESEARCH.md`, a national plan for `.com`, using the existing Ahrefs buckets, Google India autocomplete and live Exa SERP checks. ITMAITY.com needs the technical cleanup in `seo/AUDIT.md` before national SEO can work.
- Replaced the public contact details sitewide. Only `+91-99072-27112` and `support@itmaity.com` remain. Removed the old `+91-87590-27112` and the Gmail address from content, schema, contact page, privacy page, headers, footers, WhatsApp links and `llms-full.txt`. The build scan found zero old values across 68 pages.
- Updated `DEPLOYMENT.md` for the multipage build and the new markdown routes.
- Deployed to itmaity.info on 2026-12-07 from commit `374905b`. Verified live: home 200 with the 221,671-byte `index.html`, `/services/web-development.md` 200 with `content-type: text/markdown` and a 3,471-byte body, `llms.txt` live, sitemap 62 URLs. LiteSpeed defaulted `.md` to `application/octet-stream`; added `AddType text/markdown .md` and `AddCharset UTF-8 .md` to `.htaccess`, with the pre-change copy at `.htaccess.bak.md-mime`.
- Added `BING_WEBMASTER.md`. Bingbot returns 200 on `/contact/`, so Bing can be set up without the ModSecurity change. Recommended route is import from Google Search Console, then submit `https://itmaity.info/sitemap.xml` once.

### GEO batch (2026-12-07)

- Added `FAQPage` schema to the service, product, field, location and blog templates. Verified 5 questions in the service page graph.
- Added `/llms-full.txt`, 118,831 bytes, `text/plain`, with every service, product, case study and guide. Linked from `llms.txt`.
- Added `/rss.xml` with the six guides, linked in the head as `application/rss+xml`. This is a freshness and publication signal for Favorites and Discover, not a submission.
- Added the official Google Favorites deeplink to the footer on every page and to `/about/`. Used the deeplink instead of the JavaScript button because the button's `news.google.com` iframe sets a cookie and drops Lighthouse best practices to 96. Deeplink keeps 100.
- Added `GEO_PLAYBOOK.md` and `INDEXING_BATCHES.md`.
- ModSecurity was turned off for `itmaity.info` on 2026-12-07. Re-tested live: `Google-InspectionTool`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot` and `Claude-SearchBot` all return 200. `Googlebot` and `Bingbot` also return 200.
- GSC `Settings` > `Search generative AI` must be set to **Include**. Turning it to Exclude removes the site from AI features and makes it ineligible for Favorites. Set it on the domain property and check that no child property overrides it.
- Favorites still shows "No results" for `itmaity.info`. Follow the troubleshooting list in `GEO_PLAYBOOK.md`: Include control, domain property, indexing, fresh content, 24-48 hour wait.
- Deployed the GEO build on 2026-12-07. Verified live: `/rss.xml` 200 (`application/xml`, 3,432 bytes), `/llms-full.txt` 200 (`text/plain`, 118,831 bytes), `/llms.txt` 200 (`text/plain`, 4,499 bytes), `/services/web-development.md` 200 (`text/markdown`, 3,471 bytes). Google URL Inspection reports the home page as indexed.

### India targeting on .info (2026-12-07)

- Added five India service pages, each anchored to Raiganj and West Bengal so they do not duplicate the `.com` national pages: `/services/mobile-apps-india/`, `/services/seo-services-india/`, `/services/hire-developers-india/`, `/services/erp-software-india/`, `/services/crm-software-india/`.
- Added two India cost guides: `/blog/software-development-cost-india-guide/` and `/blog/mobile-app-cost-india/`.
- All seven have an answer block of 145-163 words, unique titles under 60 characters, descriptions at or under 160, FAQs with `FAQPage` schema, and internal links to the related pillars.
- Sitemap is 73 URLs, markdown endpoints 59, RSS 11 items, build 74 pages, `astro check` 0 errors.
- Fixed a sitewide layout shift: the footer logo had no reserved box and the JetBrains Mono font swapped in after first paint. The logo now reserves its aspect ratio and the mono font is preloaded in the head. `/services/mobile-apps-india/` went from 95 to 100 with CLS 0, and the home, web-development and billing pages still measure 100.
- Domain split recorded in `INDIA_KEYWORD_RESEARCH.md` section 6a: `.info` keeps the Raiganj anchor, `.com` stays national.

### Final India pages on .info (2026-12-07)

- Added three more India services: `/services/ai-development-india/`, `/services/wordpress-development-india/`, `/services/shopify-development-india/`.
- Added two more India guides: `/blog/digital-marketing-cost-india-guide/` and `/blog/website-development-cost-india-guide/`.
- All twelve `.info` India pages are now built. Answer blocks are 144-164 words, titles under 60 characters, descriptions at or under 160.
- Sitemap 78 URLs, markdown endpoints 64, RSS 13 items, build 79 pages, `llms-full.txt` 188,958 bytes, `astro check` 0 errors.
- Lighthouse on the two new pages: 100 / 100 / 100 / 100.
- Deployed the India build on 2026-12-07. Verified live: home, `/services/` hub, all eight India service pages, `/services/digital-marketing/`, `/blog/` and the four India guides return 200. Sitemap 78 URLs, `llms-full.txt` 200 `text/plain`, `/services/ai-development-india.md` 200 `text/markdown`, RSS 13 items. No old phone or Gmail on the live pages; `99072` present.

### Internal links, answer coverage and GEO refresh (2026-12-08)

- Internal linking was the biggest gap: the new India pages had 1 to 2 inbound links each. Added a rotating "More India services" block to the service template, an `IndiaServicesLinks` component on the home and about pages, and a `Services used` block on every case study driven by the new `caseStudyServices.ts`. Every India page now has at least 9 inbound internal links.
- Answer blocks completed. All 23 case studies, all 4 sector pages and all 3 location pages now have one, as do the 5 older guides and the 4 hubs. 74 of 78 pages carry an in-range block (130-180 words); only Home, About, Contact and Privacy do not, by design.
- Added two guides: `/blog/ai-automation-cost-india/` and `/blog/custom-vs-readymade-software-india/`. Both are in the sitemap, `llms.txt` and `llms-full.txt`.
- Sitemap 80 URLs, RSS 15 items, markdown endpoints 66, `llms-full.txt` 221,626 bytes.
- Re-verified live: `Google-InspectionTool`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot` and `Claude-SearchBot` all return 200 against `/services/ai-development-india/`.
- Lighthouse on a case study, a new guide, an India service page and a second case study: 100 across all four categories.

### Local authority sprint started (2026-12-08)

- Audit of public listings: a Justdial page appears as `It Maity Raiganj` in Chanditala, Computer Repair & Services, showing 5.0 from 29 reviews and 19 photos. The owner states the company has no directory listing, so this page is unclaimed and not confirmed as ours. It is not used for anything.
- No Sulekha or IndiaMART listing exists. Neither does any other directory listing, per the owner.
- The Google Business Profile does not surface for `ITMAITY Raiganj Google Maps`, so confirm whether one exists before creating a new one.
- itmaity.com still shows the retired phone and Gmail in Google's index on `/contact/` and `/`, which is a live NAP conflict. The other agent is applying the fix.
- Added `LOCAL_AUTHORITY_TRACKER.md` with one row per platform, NAP verification, weekly numbers and a private review log.
- `LOCAL_SEO.md` now carries the exact 15 service descriptions, 10 seeded Q&A answers and a 12-week post plan.
- `CONTENT_APPROVALS.md` marks the Justdial rating as unusable: no owner confirmation, no schema, no site line.
- Revised order of work: create the Google Business Profile first if none exists, then Bing Places and Apple Business Connect, then Sulekha, IndiaMART, TradeIndia and Justdial as new listings. Verify the Justdial page by phone and address before touching it.

### On-page and keyword research pass two (2026-12-08)

- Harvested 66 seed terms through Google India autocomplete. The phrases are recorded in `KEYWORD_RESEARCH_2026-12-08.md`. No volume figures are invented.
- Main finding: price intent dominates. Cost, price, charges, per camera, per point, per month and calculator appeared in almost every cluster. A second finding: autocomplete is city-biased by the query location, so it is not evidence of where demand is.
- On-page changes made from the research:
  - `/cctv-installation-raiganj/`: title now carries `Shop, Office, Home`; 4 new FAQs (buying cameras in Raiganj, per-camera cost, AMC charges, shop mobile viewing). 9 FAQs total.
  - `/network-installation-raiganj/`: 3 new FAQs (LAN cost per point, office Wi-Fi setup, adding points to an existing network). 8 total.
  - `/it-support-amc-raiganj/`: 3 new FAQs (AMC calculation, CCTV-only AMC, AMC versus call-outs). 8 total.
  - All five product pages gained a price-factor FAQ.
  - CCTV cost guide gained a per-camera and storage-calculator section.
  - Website cost guide gained a maintenance cost sentence.
  - Digital marketing cost guide gained a monthly SEO and Google Ads cost section.
- Next content queue: choosing a CCTV camera, LAN cost per point, ERP and CRM price, SEO cost in India, website maintenance cost, GST billing for a retail shop.
- Verified: `astro check` 0 errors, build 80 pages, sitemap 80, markdown 66, RSS 15. Lighthouse 100 on the CCTV page, the AMC page and the CCTV cost guide; billing measured 100 on two re-runs after one 96 from run variance.

### Deployed 2026-12-08

- Build: 84 pages, 83 sitemap URLs, 69 markdown endpoints, 18 RSS items, `llms-full.txt` 243,237 bytes, 85 HTML files.
- Archive: 8,994,469 bytes, SHA256 `088BF48B...1DA78`, 420 entries, no `.htaccess`.
- Live index.html is 224,210 bytes, matching the local build exactly, so the upload is current.
- Verified live, all `HTTP/2 200`: home, `/services/`, `/products/billing-software/`, `/case-studies/trucare-diagnostic/`, `/about/`, `/contact/`, `/cctv-installation-raiganj/`, `/rss.xml`, `/blog/seo-cost-india/`, `/blog/gst-billing-software-retail-shop/`, `/blog/website-maintenance-cost-india/`, `/services/shopify-development-india/`.
- Sitemap returns 83 URLs. `llms-full.txt` returns 200 `text/plain`. `/blog/seo-cost-india.md` returns 200 `text/markdown`, 4,854 bytes, so the `.htaccess` MIME rule survived.
- Live guide check: FAQPage schema present with 5 questions, the "In short" block renders, no retired phone or Gmail, `99072` present. All three new guides are in the live `llms.txt`.

## Next

- Request indexing for the URLs added since the last submission: the India service pages, the West Bengal pages and the five new guides. See `INDEXING_BATCHES.md`, batches 8 to 10.
- Local authority work is parked by owner decision. Do not create, claim or correct listings.
- Translations stay draft until a native reviewer is named for each locale.
- Open `/contact/` and `/case-studies/dailyfreshnow/` in a normal browser after the WAF cooldown to close the two transient checks.
- Confirm one native reviewer for each of the seven locales: Bengali, Hindi, Tamil, Telugu, Marathi, Gujarati and Kannada. Add translation records only after review. Every locale stays draft until its reviewer signs the table in `TRANSLATION_REVIEW.md`.
- Launch order when reviews arrive: Bengali and Hindi cover all 62 pages first. Tamil, Telugu, Marathi, Gujarati and Kannada start with the core pages (home, services, field services, products, case-study hub, about, contact), then case studies, sectors, locations, blog and privacy.
- Collect owner proof for Siliguri, Malda and Balurghat (job details and photos with permission) before strengthening those pages.
- Collect client-approved results, quotes and photos before adding any outcome to a case study.
- Continue the `.com` national work and keep `.info` software/product pages location-qualified.
- Decide whether to add a locations hub. Not added in this phase because only three cities have documented proof.

