# India-wide keyword research and SEO plan

Prepared 2026-12-07 for `itmaity.com`. This is the national plan. `itmaity.info` stays the local and West Bengal site.

## 0. Read this first: the domain split

- `itmaity.info`: Raiganj, North Bengal and West Bengal intent. Local field services, local software pages, local guides.
- `itmaity.com`: India-wide commercial intent. Software development, website development, digital marketing, products and national service pages.

Do not put India-wide pages on `.info` and do not put Raiganj pages on `.com`. The two sites will compete for the same query if they overlap.

## 1. Method and sources

- Ahrefs Free Keyword Generator buckets already saved in `seo/keywords/ahrefs_keywords_full.md` and `seo/keywords/keyword_map.csv`. Volumes are buckets (`>10,000`, `>1000`, `>100`, `<100`), not exact numbers. Blank KD means the free tool hid it.
- Google India autocomplete for 30 seed terms, `gl=in`, collected 2026-12-07.
- Exa semantic search for 12 commercial queries, used for the live SERP and competitor set.
- Public site audit in `seo/AUDIT.md`.
- No exact monthly volume or difficulty is invented. Anything not pulled is marked `not pulled`.

## 2. The real blocker: `.com` health

The national site cannot rank at scale in its current state. From `seo/AUDIT.md`:

- Three SEO plugins active, producing duplicate titles, descriptions, canonicals and JSON-LD.
- 956-URL sitemap, including 736 scraped tech-blog posts and product tags.
- About 10 blank or placeholder pages still indexable.
- Generic titles such as `Web-Hosting - ITMAITY` and missing H1s.
- NAP conflicts across three phone numbers and several emails.
- No clean LocalBusiness or ProfessionalService entity data.

Fix order: backup, deactivate the extra SEO plugins, clean the sitemap, remove or noindex the scraped/blank pages, then rewrite the 15 core pages. Keyword work before cleanup is wasted.

## 3. SERP landscape in India

The live SERP is split into four types. This decides what kind of page can win.

| Query type | What ranks | Implication |
|---|---|---|
| `best software development company in India` | Clutch, GoodFirms, DesignRush, The Manifest, Semrush Agencies, Best10 | Aggregators win. ITMAITY needs profiles, real reviews and a strong brand page. A self-written "best" page will not win. |
| `custom software development services India` | Agency sites: Aalpha, Thummar, Canny, Xcrino, TeamInIndia, UpNext | A deep service page with process, stack, proof and FAQs can compete. |
| `software development cost in India` | Cost guides: ITMTB, Akoode, DCT, CodingClave, Teqvira, Codazz | A real cost guide with ranges or factors can win. Do not publish fake prices. |
| `IT company Kolkata` / `digital marketing agency Kolkata` | Local agencies: Codomotive, Codeflix, Blueheaven, TechShu, Iconix, ASP Infotech | City pages need local proof, address, team and reviews. No thin city pages. |

Recurring competitors: Clutch, GoodFirms, DesignRush, The Manifest, Semrush Agencies, Aalpha, Thummar, Canny, Xcrino, TeamInIndia, UpNext, AdLift, SEO247, CoreWeb, RankMyBusiness, Codomotive, Codeflix, Blueheaven, 92bytes, Zethic, TechShu, Iconix, OZRIT, Alakmalak, Webthropic, ScalaCode, Ailoitte, QilinLab, YourTeamInIndia, DecipherZone, Nexios.

## 4. Keyword clusters

### 4.1 Software development, India

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| software development company in india | >100 | Easy | commercial | `/software/` |
| custom software development company in india | >100 | Easy | commercial | `/software/` |
| best software development company in india | >100 | Easy | commercial | brand + aggregator profiles |
| erp software development company in india | >100 | Easy | commercial | new `/erp-software-development-india/` |
| crm software development company in india | >100 | N/A | commercial | new `/crm-software-development-india/` |
| offshore software development company in india | <100 | Easy | commercial | new `/offshore-software-development-india/` |
| ai software development company in india | <100 | N/A | commercial | new `/ai-development-company-india/` |
| top software development company in india | <100 | Easy | commercial | brand + aggregator profiles |
| healthcare software development company in india | <100 | - | commercial | new `/healthcare-software-development-india/` |
| custom software development | >10,000 | Medium | commercial | `/software/` |
| custom software development services | >1000 | Medium | commercial | `/software/` |
| custom software development company | >1000 | Easy | commercial | `/software/` |
| custom software development companies | >1000 | Easy | commercial | `/software/` |
| custom software development solutions | >1000 | Easy | commercial | `/software/` |
| custom software development service | >1000 | Medium | commercial | `/software/` |
| custom software development agency | >100 | Easy | commercial | `/software/` |
| custom software development for startups | >100 | - | commercial | new `/software-development-for-startups-india/` |
| best custom software development companies | >100 | Easy | commercial | aggregator profiles + guide |

### 4.2 Website development, India

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| web development company in india | >100 | Medium | commercial | `/websites/` |
| best web development company in india | >100 | Easy | commercial | brand + aggregator profiles |
| top web development company in india | <100 | Easy | commercial | brand + aggregator profiles |
| ecommerce web development company in india | <100 | Medium | commercial | `/ecommerce-website-development-india/` |
| custom web development company in india | <100 | N/A | commercial | `/websites/` |
| affordable web development company in india | <100 | N/A | commercial | cost guide + `/websites/` |
| wordpress web development company in india | <100 | N/A | commercial | new `/wordpress-development-company-india/` |
| shopify web development company in india | <100 | - | commercial | new `/shopify-development-company-india/` |
| laravel web development company in india | <100 | - | commercial | new `/laravel-development-company-india/` |
| python web development company in india | <100 | - | commercial | new `/python-development-company-india/` |
| node js web development company in india | <100 | - | commercial | new `/nodejs-development-company-india/` |
| website design company in india | not pulled | - | commercial | `/websites/` |
| website development company in india | not pulled | - | commercial | `/websites/` |

### 4.3 Digital marketing and SEO, India

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| digital marketing services | >10,000 | Easy | commercial | `/digital-marketing/` |
| digital marketing services india | >100 | Medium | commercial | `/digital-marketing/` |
| digital marketing services in india | >100 | Medium | commercial | `/digital-marketing/` |
| best digital marketing services | >100 | Medium | commercial | brand + aggregator profiles |
| best digital marketing services in india | >100 | - | commercial | brand + aggregator profiles |
| digital marketing services for small business | >100 | - | commercial | `/digital-marketing/` + cost guide |
| digital marketing services in kolkata | >100 | - | commercial | Kolkata page only with real local proof |
| digital marketing services in mumbai | >100 | Easy | commercial | no page without proof |
| digital marketing services in bangalore | >100 | Easy | commercial | no page without proof |
| digital marketing services in delhi | >100 | Hard | commercial | no page without proof |
| digital marketing services in hyderabad | >100 | Hard | commercial | no page without proof |
| digital marketing services in chennai | >100 | Hard | commercial | no page without proof |
| seo services in west bengal | <100 | N/A | commercial | `.info` regional page or `.com` West Bengal page |
| seo services india | not pulled | - | commercial | new `/seo-services-india/` |
| seo company india | not pulled | - | commercial | new `/seo-company-india/` |
| google ads agency india | not pulled | - | commercial | new `/google-ads-agency-india/` |
| social media marketing agency india | not pulled | - | commercial | new `/social-media-marketing-india/` |

### 4.4 Mobile apps

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| mobile app development company | >1000 | Medium | commercial | new `/mobile-app-development-india/` |
| mobile app development company in india | >100 | Medium | commercial | new `/mobile-app-development-india/` |
| custom mobile app development company | >100 | Medium | commercial | new `/mobile-app-development-india/` |
| best mobile app development company in india | >100 | - | commercial | brand + aggregator profiles |
| android mobile app development company | >100 | - | commercial | new `/android-app-development-india/` |
| ecommerce mobile app development company | >100 | - | commercial | new `/ecommerce-app-development-india/` |
| mobile app development company in bangalore | >100 | Medium | commercial | no page without proof |
| mobile app development company in delhi | >100 | Easy | commercial | no page without proof |

### 4.5 Hire developers and staff augmentation

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| hire laravel developer | >100 | Easy | commercial | `/hire-us/` |
| hire laravel developer india | >100 | Easy | commercial | `/hire-us/` |
| hire laravel developer in india | >100 | Easy | commercial | `/hire-us/` |
| cost to hire laravel developer | <100 | Easy | commercial | cost section on `/hire-us/` |
| hire dedicated developers india | not pulled | - | commercial | new `/hire-dedicated-developers-india/` |
| hire software developers india | not pulled | - | commercial | new `/hire-software-developers-india/` |
| offshore development team india | not pulled | - | commercial | new `/offshore-development-team-india/` |

### 4.6 Industry software and products

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| billing software for small business | >100 | Medium | commercial | `/billing-software/` |
| gst billing software for small business | not pulled | - | commercial | `/billing-software/` |
| pathology lab software | Hard | - | commercial | `/pathology-lab-software/` |
| clinic management software | not pulled | - | commercial | `/clinic-management-software/` |
| hospital management software | >100 | Easy | commercial | `/hospital-management-software/` |
| hospital management software india | >100 | Medium | commercial | `/hospital-management-software/` |
| best hospital management software in india | >100 | Easy | commercial | product page + reviews |
| top 10 hospital management software in india | >100 | Easy | commercial | comparison guide, not a fake list |
| hospital management software price in india | <100 | - | commercial | pricing factors section, no fake price |
| school management software | >1000 | Hard | commercial | `/school-management-software-india/` |
| best school management software | >100 | Easy | commercial | product page + reviews |
| best school management software in india | >100 | Easy | commercial | product page + reviews |
| school management software in india | >100 | Medium | commercial | `/school-management-software-india/` |
| school management software price | <100 | - | commercial | pricing factors section |
| pharmacy billing software | >100 | - | commercial | `/pharmacy-billing-software-india/` |
| gym management software | >100 | - | commercial | `/gym-management-software-india/` |

### 4.7 Hosting, domain, design and back office

| Keyword | Volume bucket | KD | Intent | Page |
|---|---|---|---|---|
| cheap web hosting india | >100 | Easy | commercial | `/hosting/` |
| cheap domain registration india | >100 | Medium | commercial | `/domain/` |
| logo design services in india | <100 | Easy | commercial | `/logo-design/` |
| video editing services | >100 | Easy | commercial | `/video-editing/` |
| graphic design services in india | >100 | Easy | commercial | `/graphic-design/` |
| business email hosting india | <100 | Medium | commercial | `/business-email/` |
| website backup service | <100 | Easy | commercial | `/cloud-service/` |
| bpo services india | <100 | Medium | commercial | `/bpo-kpo/` |

## 5. Existing `.com` pages and what to do

| Page | Current target | Action |
|---|---|---|
| `/` | software development company in india | Keep. Make the H1 and intro match India intent. Fix duplicate plugins first. |
| `/software/` | custom software development company in india | Rewrite as the national software pillar. Add process, stack, industries, proof, FAQs, cost factors. |
| `/websites/` | web development company in india | Rewrite as the national website pillar. Add ecommerce, WordPress, Shopify, Laravel, cost factors. |
| `/digital-marketing/` | digital marketing services in india | Rewrite as the national digital marketing pillar. Add SEO, ads, social, content, reporting. |
| `/ecommerce-website-development-india/` | ecommerce web development | Expand with platforms, payments, shipping, catalogue, cost factors. |
| `/billing-software/` | billing software for small business | Match the product intent. Add GST, POS, inventory, reports, demo. |
| `/pathology-lab-software/` | pathology lab software | Add workflow, reports, home collection, machine interfacing. |
| `/clinic-management-software/` | clinic management software | Add appointments, records, billing, follow-ups. |
| `/hospital-management-software/` | hospital management software india | Add bed board, billing, pharmacy, ward roles. |
| `/school-management-software-india/` | school management software in india | Add fees, attendance, exams, parent app. |
| `/pharmacy-billing-software-india/` | pharmacy billing software | Add batch, expiry, GST, stock. |
| `/gym-management-software-india/` | gym management software | Add memberships, renewals, attendance, payments. |
| `/hire-us/` | hire laravel developer india | Expand to hire dedicated developers, roles, process, cost factors. |
| `/hosting/` | cheap web hosting india | Add plans only if real, else factors and support. |
| `/domain/` | cheap domain registration india | Add TLDs, transfer, DNS, renewal. |
| `/logo-design/` | logo design services in india | Add process, deliverables, revisions, files. |
| `/video-editing/` | video editing services | Add formats, turnaround, revisions, examples. |
| `/graphic-design/` | graphic design services in india | Add social, print, brand kits. |
| `/business-email/` | business email hosting india | Add setup, migration, security, support. |
| `/cloud-service/` | website backup service | Add backup, restore, monitoring. |
| `/bpo-kpo/` | bpo services india | Add voice, chat, back office, process. |

## 6. New pages to build, in order

Status on 2026-12-07: built on **itmaity.info**, anchored to Raiganj and West Bengal so they do not duplicate the `.com` national pages.

Live on `.info` after the next deploy:

1. `/services/mobile-apps-india/`
2. `/services/seo-services-india/`
3. `/services/hire-developers-india/`
4. `/services/erp-software-india/`
5. `/services/crm-software-india/`
6. `/services/ai-development-india/`
7. `/services/wordpress-development-india/`
8. `/services/shopify-development-india/`
9. `/blog/software-development-cost-india-guide/`
10. `/blog/mobile-app-cost-india/`
11. `/blog/digital-marketing-cost-india-guide/`
12. `/blog/website-development-cost-india-guide/`

All twelve India pages on `.info` are built. Each keeps the Raiganj anchor in the title and intro.

Next families on `.info` if they are wanted: AI development for a specific industry, healthcare software, and a national Laravel page. Do not add a page unless the service is real and the intent is distinct from the `.com` page.

## 6a. Domain overlap warning

`itmaity.info` and `itmaity.com` are both live. If they publish the same India head term with similar titles, they compete for the same query.

Current split:

- `.info` pages use the pattern `<service> in India, from Raiganj` and mention Raiganj and West Bengal in the title, intro and FAQs.
- `.com` pages use the pattern `<service> company in India` with no local anchor.

Do not publish an `.info` page without the Raiganj anchor, and do not add Raiganj to the `.com` pages. If one domain clearly loses, 301 that family to the winner. Check Search Console per property after 60 days.

Each page needs: one intent, a unique title and H1, a 134-167 word answer block, what is included, process, proof, cost factors, 5 FAQs, internal links and `Service` + `FAQPage` + `BreadcrumbList` schema.

## 7. The "best" problem

`best software development company in India` is dominated by Clutch, GoodFirms, DesignRush, The Manifest and Semrush Agencies. A new page will not outrank them quickly. Do this instead:

1. Create and complete profiles on Clutch, GoodFirms, DesignRush, Semrush Agencies, The Manifest, TopDevelopers, TechReviewer and SoftwareWorld.
2. Ask every real client for a review. Do not filter, incentivise or write reviews.
3. Link the profiles from the site and from `sameAs`.
4. Publish a genuine "how to choose a software development company in India" guide that can rank in the research phase.
5. Only then expect the brand to appear in the "best" lists.

## 8. All SEO types to run

### Technical

- One SEO plugin only. Remove duplicate titles, descriptions, canonicals and JSON-LD.
- Clean sitemap: remove scraped posts, product tags, blank pages.
- Fix missing H1s and generic titles.
- Add `Sitemap:` to `robots.txt` and explicit AI crawler groups.
- Core Web Vitals: image sizes, font loading, Elementor bloat.
- Internal links: pillar to service to case study to guide.
- Canonical and redirect map for duplicate policy pages.

### On-page

- Exact intent in title and H1.
- Answer block in the first 150 words.
- Service, process, proof, cost factors, FAQs.
- Unique meta description per page.
- Descriptive alt text.

### Content

- Pillar pages for software, websites, digital marketing.
- Cost guides for each pillar.
- Comparison pages: custom vs SaaS, agency vs freelancer, SEO vs ads.
- Industry pages: healthcare, school, retail, services.
- Case studies with real proof only.

### Local

- Only real locations. Raiganj, Kolkata if the office is real.
- Google Business Profile, citations, reviews.
- No programmatic city pages without proof.

### Off-page

- Aggregator profiles and reviews.
- Guest posts and expert quotes.
- Partnerships, associations, local media.
- LinkedIn and YouTube.
- No paid link schemes.

### E-E-A-T

- Real author pages, roles and credentials.
- Real case studies, dates, clients with permission.
- Clear contact, address and company details.
- No invented awards, reviews, prices or results.

### AI / GEO

- `llms.txt` and `llms-full.txt`.
- Markdown endpoints for key pages.
- AI crawler access verified.
- FAQ and Service schema.
- Consistent entity data.

### Analytics and conversion

- GA4 events for calls, WhatsApp, forms and quote clicks.
- GSC India filter and query/page reports.
- Rank tracking for the priority clusters.
- Monthly report with what changed and what did not.

## 9. 90-day plan

### Days 1-7: cleanup

- Backup the `.com` site.
- Deactivate the extra SEO plugins. Keep one.
- Clean the sitemap. Remove or noindex scraped posts, product tags and blank pages.
- Fix duplicate titles, descriptions, canonicals and schema.
- Add the sitemap line and AI crawler groups to `robots.txt`.

### Days 8-21: core pages

- Rewrite `/`, `/software/`, `/websites/`, `/digital-marketing/`.
- Rewrite `/ecommerce-website-development-india/`.
- Add internal links and schema.
- Fix H1s and meta on the top 15 pages.

### Days 22-45: money pages

- Build `/mobile-app-development-india/`, `/seo-services-india/`, `/hire-dedicated-developers-india/`.
- Build the three cost guides.
- Build `/erp-software-development-india/` and `/crm-software-development-india/`.
- Add answer blocks and FAQs.

### Days 46-70: industry and proof

- Rewrite the hospital, school, clinic, pathology, billing, pharmacy and gym pages.
- Publish two real case studies.
- Add comparison guides.
- Start the aggregator profiles.

### Days 71-90: authority

- Complete Clutch, GoodFirms, DesignRush, Semrush and The Manifest profiles.
- Ask 20 real clients for reviews.
- Pitch 5 guest posts or expert quotes.
- Run the first monthly report and prune what did not work.

## 10. Measurement

- Search Console: India filter, queries, pages, impressions, clicks, average position.
- Rank tracker: the 25 primary keywords in section 4.
- GA4: calls, WhatsApp, forms, quote requests.
- Aggregator profiles: views, leads, reviews.
- Monthly: pages published, links earned, reviews received, leads from organic.

## 11. What not to do

- Do not publish fake prices, reviews, ratings, client counts or results.
- Do not create 50 city pages with the same text.
- Do not put India pages on `.info` or Raiganj pages on `.com`.
- Do not chase "best" with a self-written list.
- Do not keyword-stuff titles or H1s.
- Do not buy links or reviews.
- Do not run national SEO before the `.com` technical cleanup.

## 12. Sources

- Ahrefs Free Keyword Generator buckets: `seo/keywords/ahrefs_keywords_full.md`.
- Page map: `seo/keywords/keyword_map.csv`.
- Google India autocomplete, collected 2026-12-07.
- Exa SERP checks, 2026-12-07: Clutch, GoodFirms, DesignRush, The Manifest, Semrush Agencies, Aalpha, Thummar, Canny, Xcrino, TeamInIndia, UpNext, AdLift, SEO247, CoreWeb, RankMyBusiness, Codomotive, Codeflix, Blueheaven, 92bytes, Zethic, TechShu, Iconix, OZRIT, Alakmalak, Webthropic, ScalaCode, Ailoitte, QilinLab, YourTeamInIndia, DecipherZone, Nexios.
- Site audit: `seo/AUDIT.md`.
