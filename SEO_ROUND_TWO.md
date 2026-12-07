# ITMAITY.info: SEO, GEO and AEO Round Two

Date: 2026-12-07
Scope: itmaity.info only. The .com national site and the .in redirect stay separate.
Status: phase 1 and 2 implemented. The `llms.txt`, `llms-full.txt`, `rss.xml`, explicit AI crawler rules, employee/Person schema, `FAQPage` schema, 24 answer blocks, 52 markdown endpoints and the West Bengal commercial pages are in the build. The remaining work is in section 5. The India-wide plan is in `INDIA_KEYWORD_RESEARCH.md` and targets itmaity.com.

## 1. What Round One delivered

- 62 English pages: home, 4 field pages, field projects, about, contact, privacy, 23 case studies, case-study hub, 4 sector pages, services hub plus 8 service pages, products hub plus 5 product pages, 3 location pages, blog hub plus 6 guides.
- Unique titles, descriptions, canonicals, OG tags, breadcrumbs and JSON-LD on the new pages.
- Manual 62-URL sitemap, robots.txt pointing to it.
- Lighthouse 100 on the new templates and the about page; home measured 99 and 100 on different runs.
- Live deploy of the multipage build; sitemap now 66 URLs.
- Eight-locale foundation, native-review gate, language switcher hidden until review.
- Two token-saving tools are now available: claude-seo (Claude plugin, enabled) and geo-seo-claude (installed under `~/.claude/skills/geo` with its own venv).

## 2. Research findings for 2026

### 2.1 Google's official position

Google published a consolidated guide to optimizing for generative AI features in Search on 15 May 2026, updated 2 December 2026. The key points:

- **AEO and GEO are still SEO.** Google says optimizing for generative AI search is optimizing for the search experience.
- **The AI features use retrieval-augmented generation (RAG) and query fan-out.** Google retrieves pages from its Search index, then generates an answer with supporting links.
- **A page must be indexed and eligible to show a snippet** before it can appear in AI Overviews or AI Mode.
- **Content quality dominates.** Google asks for unique, non-commodity, people-first content with a first-hand point of view, accurate facts and a clear structure.
- **Do not create a page for every fan-out query.** Google calls this scaled content abuse.
- **llms.txt is ignored by Google Search.** Google says you do not need new AI text files or special markup. You may publish them for other systems; they will neither help nor hurt Google rankings.
- **No special schema is required for AI search.** Structured data still helps rich results.
- **No special "chunking" is required.** Write for readers, with clear sections.
- **No inauthentic mentions.** Google's ranking and spam systems both apply.
- **Local and commerce details matter.** Google points to Google Business Profile and Merchant Center for local and product visibility in AI responses.
- **Measure with Search Console.** The Generative AI performance report and the Insights report show AI Overviews and AI Mode performance, including impression share and query groups.
- **Agentic experiences are emerging.** Browser agents read the DOM, screenshots and accessibility tree. Google points to agent-friendly site guidance and the Universal Commerce Protocol.

### 2.2 What still matters for non-Google AI engines

Google ignoring llms.txt does not make it useless. The llms.txt proposal v2.1 is used by agents and by ChatGPT, Claude and Perplexity-style systems, and Lighthouse audits it as part of agentic browsing. The practical split:

- **Google:** normal SEO, indexed pages, snippets, GBP for local.
- **Other AI engines:** allow their search crawlers, publish a clean `llms.txt`, and offer markdown versions of important pages.
- **Training versus search:** decide separately. Search crawlers affect citations; training crawlers affect model data. A site can allow search and decline training.

Documented crawler controls:

| Provider | Search crawler | Training crawler | User-triggered |
|---|---|---|---|
| Google | Googlebot | Google-Extended (product token, not a UA) | Googlebot / browser agents |
| OpenAI | OAI-SearchBot | GPTBot | ChatGPT-User |
| Anthropic | Claude-SearchBot | ClaudeBot | Claude-User |
| Perplexity | PerplexityBot | not separately documented | Perplexity-User |
| Microsoft | Bingbot | not separately documented | Copilot uses the Bing index |

Robots.txt is a request, not access control. A CDN, WAF or bot-management rule can still reject a crawler. The current LiteSpeed reCAPTCHA on this host is a live example: `Google-InspectionTool` and a Chrome GET receive a 307 to `recaptcha.cloud` on HTML pages, while the Googlebot user-agent gets 200. That must be checked for every AI crawler before any GEO work.

### 2.3 The GEO research

The Princeton, Georgia Tech, Allen Institute and IIT Delhi paper "GEO: Generative Engine Optimization" (KDD 2024) found that GEO methods can boost visibility by up to 40% in generative engine responses, and that the best tactics vary by domain. The paper does not promise rankings; it shows that citation-worthy structure, statistics, quotes and source references help.

### 2.4 Local AI visibility

Whitespark's 2026 Local Search Ranking Factors survey, with 47 local experts, added an AI Search visibility column for the first time. The top AI visibility factors were:

1. Presence on expert-curated "best of" and similar lists.
2. A dedicated page for each service.
3. Prominence on key industry-relevant domains.
4. Quality and authority of unstructured citations: newspaper articles, blog posts, government sites, industry associations.
5. Authority of the third-party sites where reviews live.
6. Geographic keyword relevance of content.
7. Quantity of unstructured citations.
8. High Google ratings.
9. Website focus on a specific niche.
10. Scannable content structure.

The report also says citations are back: three of the top five AI visibility factors are citation factors. In local pack rankings, the top factors are the primary GBP category, proximity, keywords in the business title, a physical address in the city, business hours, ratings, review quantity and recency, and a dedicated page for each service. Title-tag length is called a myth.

### 2.5 AEO content geometry

A widely repeated 2026 observation, not a Google rule, is the 134-167 word extractable passage. The first paragraph should answer the page question in 134 to 167 words, with a definitional first sentence, named entities, one sourced statistic and a short preview of the page. The same sources recommend question-format H2s, short paragraphs, bullets, tables and an FAQ block.

Treat this as a writing heuristic. Test it on this site; do not turn it into a sitewide rule without evidence.

## 3. Current position

### Strengths

- Clean technical base: static Astro, 200 responses, canonical tags, one H1 per page, valid JSON-LD, 62-URL sitemap, robots.txt.
- Strong local and field positioning: Raiganj, Uttar Dinajpur, North Bengal, with field deployment proof.
- Real proof pages: 23 case studies, 4 sectors, 3 locations with documented work.
- Dedicated service pages for the core field services and eight software services.
- Products with local angles and links to the .com detail pages.
- Six local guides that answer real pre-sale questions.
- Eight-locale foundation ready for reviewed translations.
- Lighthouse 100 on the new templates.

### Gaps that Round Two must close

1. **Crawler access is unproven and partly blocked.** LiteSpeed reCAPTCHA challenges `Google-InspectionTool` and browser-like requests on HTML pages. The AI crawler test from this network failed with connection resets after the WAF rate limit, so the real status is unknown. This is the first blocker.
2. **GSC sitemap still says "Couldn't fetch"** on the fresh 7 December submission, with no Last read.
3. **No `llms.txt` and no markdown endpoints.** There is no `public/llms.txt` in the build.
4. **No GBP audit or optimisation plan.** The site has the address and phones, but the Google Business Profile is not measured here.
5. **No reviews or testimonials system.** No genuine review page, no review collection process.
6. **No entity/author layer.** Team bios exist on the about page, but there is no Person schema, no author pages and no consistent sameAs across profiles.
7. **No AI visibility baseline.** Nobody has measured which prompts mention ITMAITY today.
8. **No authority/citation programme.** No local news, industry association, best-of list or directory plan.
9. **No answer-block standard.** Page intros are short; they were not written to be extracted.
10. **No server-log view of AI crawlers.** No way to see GPTBot, ClaudeBot, PerplexityBot or OAI-SearchBot hits and status codes.
11. **No last-reviewed dates** on service, product and guide pages.
12. **No comparison, glossary or cost pages** beyond the six existing guides.

## 4. Round Two objectives and KPIs

| Objective | KPI | Target |
|---|---|---|
| Crawler access | Target AI search crawlers returning 200 on `/`, `/services/`, `/products/`, `/blog/`, `/case-studies/` | 100% |
| Google indexing | GSC sitemap status and indexed pages | Sitemap Success, 62 discovered, 40+ indexed in 90 days |
| AEO coverage | Priority pages with a 134-167 word answer block, 3+ question H2s and FAQ | 12 pages |
| AI visibility | Prompt set where ITMAITY is mentioned or cited | Baseline + 5 prompts by day 90 |
| Local | GBP completeness and genuine reviews | 100% complete, 10+ new reviews |
| Authority | Expert-curated, local news or association mentions | 5 |
| Content | New answer-first pages | 10 |
| Technical | Lighthouse and INP | 100 scores maintained, INP under 200 ms |

## 5. Workstreams

### P0: unblock crawlers and fix measurement (week 1)

1. **Allowlist the search crawlers at the LiteSpeed WAF.** Googlebot, Google-InspectionTool, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User, Bingbot. Allow GPTBot, ClaudeBot and Google-Extended only if the owner wants training access. Use Google, OpenAI, Anthropic, Perplexity and Bing published IP ranges, not copied lists.
2. **Verify with a real request and the server log.** Test each user-agent and check for 200, not 307/406. Check the access log for the request and the status.
3. **Fix the GSC sitemap.** Remove the failed row, resubmit once, confirm the Submitted date changes and Last read appears.
4. **Enable the Search Console generative AI report** for the property and check the Insights report.
5. **Bing Webmaster and IndexNow.** Submit the sitemap, enable IndexNow, request the core pages.
6. **Create the AI crawler log view.** A saved command or small script that greps the access log for `GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|PerplexityBot|Bytespider|CCBot|Googlebot` and counts status codes and top URLs.
7. **Baseline the AI prompt set** (section 7) before changing content.

### P1: AEO content system (weeks 2-4)

1. **Adopt a page template:**
   - H1 with the page question.
   - A 134-167 word opening that answers it, with a definitional first sentence, named entities, one sourced fact and a preview.
   - "What you need to know" bullets.
   - Question-format H2s.
   - A comparison or decision table where relevant.
   - A five-question FAQ.
   - A "last reviewed" date.
   - Internal links to the service, case study, product and guide pages.
2. **Rewrite the 12 priority pages** (section 6).
3. **Add 10 new answer-first pages:**
   - CCTV installation cost in Raiganj: full pricing-factor guide.
   - CCTV camera types for a shop in North Bengal.
   - LAN cabling cost and what decides it.
   - Computer hardware warranty and local service in Raiganj.
   - AMC scope checklist for a shop or clinic.
   - Billing software vs custom software for a Raiganj shop.
   - Pathology lab software vs manual registers.
   - Clinic software vs paper records in a small clinic.
   - IT support response: what to expect from a local team.
   - Raiganj IT and CCTV glossary.
4. **Add a real author layer.** Use the confirmed team: Manish Maity (Operation Head), Mohammad Hammas Ansari (Senior Developer), Shibam Bhattacharjee (Senior Video Editor), and the rest. Add `Person` schema with `name`, `jobTitle`, `worksFor`, `sameAs` only where a real profile exists. Do not invent credentials.
5. **Adopt the passage rule as a test, not a law.** Measure whether the rewritten openings are cited more often before applying it sitewide.

### P1: entity and brand authority (weeks 2-6)

1. **Upgrade the Organization schema.** Add `founder` or `employee` only with confirmed names and roles, `knowsAbout` for the field and software services, `areaServed` for Raiganj, Uttar Dinajpur, North Bengal and India, and `sameAs` for the five confirmed social profiles.
2. **Audit the Google Business Profile.** Primary category, secondary categories, predefined services, custom services, hours, service areas, photos, videos, products, Q&A, posts, booking and messaging. Match the NAP exactly to the site.
3. **Start genuine review collection.** Ask real clients after a completed job. Never buy, incentivise or invent reviews. Add a reviews/testimonials page only when real reviews exist.
4. **Build citations.** Local directories, industry directories, Uttar Dinajpur and North Bengal business listings, chambers, associations. Keep the name, address, phone and website identical.
5. **Pursue expert-curated and local mentions.** Local newspapers, community groups, school and college projects, business associations, "best of Raiganj" lists where they exist. Offer a real story: a local team, a field deployment, a software product, a training session.
6. **Use the video skill.** Shibam can produce short service and case-study videos for YouTube and social. Video is a citation surface for AI answers.
7. **Do not fake authority.** No invented awards, review counts, client logos, years or rankings.

### P1: llms.txt and agent readiness (weeks 3-5)

1. **Publish `public/llms.txt`** with:
   - H1: ITMAITY.
   - A blockquote summary of the site and its local/field focus.
   - `Base URL: https://itmaity.info/`.
   - H2 sections for Services, Products, Case studies, Locations, Guides and Company.
   - Markdown links to the most important pages, with a short note on each.
2. **Publish `public/llms-full.txt`** only if it stays small enough to be useful. It is a convenience, not a Google requirement.
3. **Add markdown endpoints for the top pages.** For example `/services/web-development.md`, `/products/billing-software.md`, `/blog/cctv-installation-cost-raiganj.md`. In Astro, generate them from the same data files, not by hand.
4. **Add link relations.** On the HTML pages, add `<link rel="alternate" type="text/markdown" href="...">` and `<link rel="describedby" href="/llms.txt">` for the pages that have markdown versions.
5. **Make robots.txt explicit.** Separate groups for search crawlers, training crawlers and the sitemap. Do not rely on a wildcard alone.
6. **Run Lighthouse agentic browsing.** Check the llms.txt audit and the agent-friendly checks. Explore WebMCP and UCP only as research, not as a launch requirement.

### P2: content clusters and local SEO (weeks 4-10)

1. **Build five clusters, each with a hub and spokes:**
   - CCTV: installation, cost, camera count, AMC, case studies.
   - Networking: LAN, Wi-Fi, structured cabling, cost, field deployments.
   - Hardware: computer shop, laptops, warranty, repair vs buy, support.
   - Software services: software development, web, mobile, ERP/CRM, AI, cloud, security.
   - Products: billing, lab, clinic, hospital, AI booking.
2. **Add a related-answers block** to every service and product page: three question links, two case studies, one guide.
3. **Strengthen the three location pages** only with real job details, photos and permission. Do not create more city pages without proof.
4. **Add local GBP posts** for jobs, offers and events. Keep the posts factual.
5. **Add a reviews page** when real reviews exist. Link it from the footer and the about page.
6. **Add a glossary** for CCTV, LAN, Wi-Fi, AMC, ERP, CRM, LIS, GST and local terms. Link each term to the relevant page.

### P2: technical and international (weeks 6-12)

1. **Core Web Vitals:** keep LCP under 2.5 s, INP under 200 ms, CLS under 0.1 on mobile.
2. **Accessibility:** keep Lighthouse accessibility at 100.
3. **Sitemap, canonical, hreflang:** keep the 62-URL sitemap accurate; self-canonicals; `en` and `x-default` only until a translation is reviewed.
4. **No index bloat:** do not create pages for every fan-out query or every city.
5. **Bengali and Hindi first** after native review. Then Tamil, Telugu, Marathi, Gujarati and Kannada. Keep the review gate.

## 6. Twelve priority pages

| Page | Answer-block angle | Schema | Internal links |
|---|---|---|---|
| `/` | CCTV, networking and IT hardware in Raiganj | Organization, WebSite | services, products, case studies, blog |
| `/cctv-installation-raiganj/` | What CCTV installation in Raiganj includes and what decides the price | Service | cost guide, AMC guide, case studies |
| `/network-installation-raiganj/` | LAN, Wi-Fi and structured cabling for a North Bengal office | Service | cost guide, field projects, hardware |
| `/computer-hardware-raiganj/` | Computer shop in Raiganj: what to check before buying | Service | warranty guide, repair page, support |
| `/it-support-amc-raiganj/` | What an AMC for CCTV and networks should cover | Service | AMC guide, CCTV, network |
| `/services/software-development/` | Software development in Raiganj for business workflows | Service | ERP, billing product, case studies |
| `/services/web-development/` | Website development in Raiganj for local businesses | Service | case studies, contact, hosting |
| `/products/billing-software/` | Billing software in Raiganj: GST, POS, stock and dues | SoftwareApplication | billing guide, HRACFI case study |
| `/products/pathology-lab-software/` | Pathology lab software in North Bengal | SoftwareApplication | TruCare, lab system, network |
| `/products/clinic-management-software/` | Clinic software in Raiganj: appointments, records, billing | SoftwareApplication | clinic case studies, AI booking |
| `/case-studies/the-health-care/` | Diagnostic centre site: tests, packages, reports | CreativeWork | healthcare sector, lab product |
| `/blog/cctv-installation-cost-raiganj/` | CCTV cost in Raiganj: what decides the price | BlogPosting | CCTV page, AMC guide, contact |

## 7. AI prompt baseline

Run these 20 prompts once a month on ChatGPT, Perplexity, Gemini, Claude and Google AI Mode. Record whether ITMAITY is mentioned, linked, cited or recommended, and who is recommended instead.

1. Who installs CCTV in Raiganj?
2. Best CCTV installation company in Raiganj.
3. How much does CCTV installation cost in Raiganj?
4. CCTV camera dealer in Uttar Dinajpur.
5. Computer shop in Raiganj for laptops.
6. Where can I buy a desktop in Raiganj?
7. IT support and AMC in Raiganj.
8. LAN and Wi-Fi installation in North Bengal.
9. Structured cabling company in Raiganj.
10. Software company in Raiganj.
11. Website development in Raiganj.
12. Mobile app development in Raiganj.
13. ERP software in Raiganj.
14. Billing software for a shop in Raiganj.
15. Pathology lab software in North Bengal.
16. Clinic management software in Raiganj.
17. AI appointment booking for a clinic in India.
18. CCTV installation in Siliguri.
19. IT support in Balurghat.
20. Computer shop in Malda.

Also record the sources each engine cites. The source list is more useful than the brand mention alone.

## 8. Measurement

Weekly:

- GSC sitemap status, indexed pages, generative AI report, Insights.
- Server log: AI crawler hits by user-agent, status code and top URL.
- GBP: views, calls, directions, messages, new reviews.
- New content: answer blocks, FAQs, internal links.

Monthly:

- 20-prompt AI visibility run.
- Brand mentions: Reddit, YouTube, LinkedIn, local news, directories.
- Core Web Vitals field data.
- Content decay and refresh list.

Do not measure by live Lighthouse bursts. Use the local preview, as the earlier Imunify360 rate-limit showed.

## 9. 30, 60, 90 days

### Day 30

- WAF allowlist and crawler verification.
- GSC sitemap fixed; Bing and IndexNow live.
- AI prompt baseline recorded.
- 12 answer blocks drafted and published.
- `llms.txt` published.
- GBP audit complete with a fix list.

### Day 60

- Six new answer-first pages live.
- Person and Organization schema upgraded.
- Review collection started; first genuine reviews requested.
- Three local citations built.
- Five expert or local mentions pitched.
- Markdown endpoints for the top pages.

### Day 90

- Ten new pages live.
- AI visibility re-measured; compare to baseline.
- GBP complete, 10+ new reviews.
- Internal link audit; no orphan pages.
- Bengali and Hindi only if native review is signed.

## 10. Guardrails

- No fake reviews, ratings, awards, founding dates, prices, job counts or client results.
- No doorway or swapped-city pages.
- No pages for every fan-out query.
- No llms.txt expectation for Google.
- No keyword stuffing.
- No AI-generated content without human review.
- No crawler allowlist without verifying the real IP and user-agent.
- No DNS, .in or Cloudflare changes without owner approval.
- No live Lighthouse bursts.

## 11. Tools

- `claude-seo` is already installed and enabled as a Claude plugin. Commands: `/seo audit`, `/seo geo`, `/seo agentic`, `/seo schema`, `/seo local`, `/seo sitemap`, `/seo hreflang`, `/seo google`.
- `geo-seo-claude` is installed at `~/.claude/skills/geo` with 15 sub-skills and 5 agents. Commands: `/geo audit`, `/geo citability`, `/geo crawlers`, `/geo llmstxt`, `/geo brands`, `/geo platforms`, `/geo schema`, `/geo technical`, `/geo content`, `/geo report`. Its venv is at `~/.claude/skills/geo/.venv`; Playwright browsers are not installed.
- `graphify query` before reading many files.
- `ccusage daily` for token spend.

## 12. Sources

- Google, Optimizing your website for generative AI features on Google Search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search Central blog, 15 May 2026: https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing
- llms.txt proposal v2.1: https://llmstxt.org/
- Aggarwal et al., GEO: Generative Engine Optimization, KDD 2024: https://arxiv.org/abs/2311.09735
- Whitespark, 2026 Local Search Ranking Factors: https://whitespark.ca/local-search-ranking-factors/
- Okara, robots.txt for AI crawlers, 2026: https://okara.ai/blog/robots-txt-for-ai-crawlers
- Data for AI Search, the 134-167 word extractable passage rule: https://dataforaisearch.com/learn/extractable-passage-rule
