# GEO and AEO playbook

Goal: make itmaity.info easy for Google AI Overviews, AI Mode, ChatGPT, Perplexity, Claude, Copilot and Gemini to retrieve, quote and link. No cloaking, no fake reviews, no invented facts.

Last updated: 2026-12-07

## 0. The hard blocker: the WAF resets AI crawlers

Verified on 2026-12-07:

- `Googlebot` gets 200.
- `Bingbot` gets 200.
- `Google-InspectionTool` gets a 307 to `recaptcha.cloud`.
- `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `Claude-SearchBot`, `ClaudeBot` get a TLS connection reset.

`recaptcha.cloud` redirects to `malware.expert/recaptcha/`, so this is the Malware.Expert ModSecurity rule set. Until it is off or the agents are whitelisted, ChatGPT, Perplexity and Claude cannot read the site, and no on-page work will be cited.

Fix: `HOST_FIXES.md`, Fix A (cPanel > Security > ModSecurity > `itmaity.info` OFF). Verify with the small batch in section 5 below.

## 1. Google Search generative AI control

Official doc: https://support.google.com/webmasters/answer/16908024

Direct link: https://search.google.com/search-console/settings/search-gen-ai

1. Open Search Console for `itmaity.info`.
2. Go to `Settings` > `Search generative AI`.
3. Confirm the choice is **Include my site's links and content in Search generative AI features**.
4. This is the default, but check it. If it is excluded, AI Overviews, AI Mode and Discover AI cannot show the site.

The same page links the Generative AI performance report. Use it after 28 days to see impressions and clicks from AI features.

## 2. Google Favorites (formerly Preferred Sources)

Official doc: https://developers.google.com/search/docs/appearance/favorites

Favorites is the current name. A user who adds `itmaity.info` as a favorite is more likely to see its links in Top Stories, AI Mode and AI Overviews, with a badge. This is a user-side selection, not a ranking guarantee.

Eligibility:

- Only domain-level and subdomain-level sites are eligible. `itmaity.info` is a domain property, so it qualifies.
- The site must be included in Search generative AI features (section 1).
- The site should publish fresh content.

Check the listing:

1. Open https://www.google.com/preferences/favorites
2. Search `itmaity.info`.
3. If it appears, the site is eligible. If not, check section 1 and wait for a recrawl.

What is implemented:

- A deeplink in the site footer on every page: `https://www.google.com/preferences/favorites?q=itmaity.info`.
- A deeplink card on `/about/`.
- The deeplink is the official alternative to the JavaScript button. It avoids a third-party script, a cookie and the Lighthouse best-practices hit the script caused.

Optional upgrade: the standard JavaScript button from the official doc. If it is added, expect a `news.google.com` iframe cookie and a Lighthouse best-practices deduction.

## 3. Retrieval files and endpoints

- `/llms.txt`: curated index with the services, products, case studies, guides and company pages.
- `/llms-full.txt`: every service, product, case study and guide in one plain-text file, about 119 KB. This is the one URL to give an agent that needs the whole site.
- `/<page>.md`: 48 markdown endpoints, with `rel="alternate" type="text/markdown"` on the matching HTML page.
- `robots.txt`: explicit groups for Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot and Applebot, plus GPTBot, ClaudeBot, Google-Extended and CCBot.
- `sitemap.xml`: 62 HTML URLs.

Do not expect `llms.txt` to force inclusion. It is a convenience. The crawler must still be allowed and the content must still be good.

## 4. Structured data coverage

Global, on every page:

- `Organization` + `ProfessionalService` with address, contact points, area served, social `sameAs`, employees and `knowsAbout`.
- `WebSite` with publisher.

Page level:

- `Service` + `WebPage` + `BreadcrumbList` + `FAQPage` on field, service and location pages.
- `SoftwareApplication` + `WebPage` + `BreadcrumbList` + `FAQPage` on product pages.
- `BlogPosting` + `WebPage` + `BreadcrumbList` + `FAQPage` on guides.
- `CreativeWork` + `WebPage` + `BreadcrumbList` on case studies.
- `AboutPage` with a `Person` list on `/about/`.

The `FAQPage` markup matches the visible FAQ on each page. Do not add FAQ schema without visible questions.

## 5. Crawler verification

Run one or two at a time. Do not sweep all 62 URLs.

```powershell
curl.exe -sI -A "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)" "https://itmaity.info/contact/" | Select-Object -First 6
curl.exe -sI -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)" "https://itmaity.info/" | Select-Object -First 6
curl.exe -sI -A "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)" "https://itmaity.info/" | Select-Object -First 6
curl.exe -sI -A "Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com/claude-searchbot)" "https://itmaity.info/" | Select-Object -First 6
curl.exe -sI -A "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" "https://itmaity.info/" | Select-Object -First 6
```

Expected after the WAF fix: 200 with HTML. A reset or 307 means the WAF is still blocking.

## 6. Content rules for AI answers

- Put the answer in the first 150 words. The "In short" blocks already do this.
- Use question-shaped H2s and H3s that match how people ask.
- Keep one claim per sentence. Avoid "we are the best".
- Use concrete local nouns: Raiganj, Uttar Dinajpur, North Bengal, the actual service, the actual product.
- No invented prices, review counts, ratings, client names, dates, job counts, response times or results.
- Attribute client claims to the client. Do not turn a client's Google rating into an ITMAITY result.
- Add a date only when it is real.
- Keep NAP identical to `LOCAL_SEO.md`.
- Do not publish patient data, customer financial data, demo credentials or private screenshots.

## 7. Measurement

- Search Console > `Settings` > `Search generative AI` for the control.
- Search Console > Generative AI performance report (after 28 days).
- Bing Webmaster Tools > Site Explorer and Search performance.
- Server access logs: count `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Google-Extended` requests after the WAF fix.
- Manual prompt checks every month, using the same 20 prompts in `SEO_ROUND_TWO.md`. Record whether the brand appears, is cited, or is absent. Do not record a win that did not happen.

## 8. Monthly checklist

- [ ] WAF still allows the AI crawlers.
- [ ] GSC Search generative AI control still says Include.
- [ ] `itmaity.info` still appears in the Favorites tool.
- [ ] `/llms.txt` and `/llms-full.txt` return 200.
- [ ] One priority page has fresh, real content.
- [ ] FAQ schema still matches the visible FAQ.
- [ ] No new invented claims or client data.
- [ ] Check the Generative AI performance report.

## 9. What not to do

- Do not cloak content for AI crawlers.
- Do not create fake reviews, fake citations or fake author profiles.
- Do not block Google-Extended and expect AI Overviews to keep using the site. Google-Extended controls training, not the Search generative AI control.
- Do not add `FAQPage` schema to a page without visible FAQs.
- Do not promise inclusion in ChatGPT, Perplexity, Claude or Gemini. These systems choose their sources.
- Do not disable the WAF server-wide. Only the `itmaity.info` domain.

## Official sources

- Search generative AI control: https://support.google.com/webmasters/answer/16908024
- Favorites publisher guide: https://developers.google.com/search/docs/appearance/favorites
- Favorites tool: https://www.google.com/preferences/favorites
- Google AI features and Search: https://developers.google.com/search/docs/appearance/ai-features
- Generative AI performance report: https://support.google.com/webmasters/answer/16984139
- Google crawlers: https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers
- OpenAI bots: https://platform.openai.com/docs/bots
- Anthropic crawlers: https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity bots: https://docs.perplexity.ai/guides/bots
