# GEO and AEO playbook

Goal: make itmaity.info easy for Google AI Overviews, AI Mode, ChatGPT, Perplexity, Claude, Copilot and Gemini to retrieve, quote and link. No cloaking, no fake reviews, no invented facts.

Last updated: 2026-12-07

## 0. The hard blocker: the WAF resets AI crawlers

Verified on 2026-12-07, after ModSecurity was turned off for the domain:

- `Google-InspectionTool`: 200
- `Googlebot`: 200
- `Bingbot`: 200
- `OAI-SearchBot`: 200
- `GPTBot`: 200
- `PerplexityBot`: 200
- `Claude-SearchBot`: 200

Before the change, `Google-InspectionTool` got a 307 to `recaptcha.cloud` and the AI agents were reset at the TLS handshake. `recaptcha.cloud` redirects to `malware.expert/recaptcha/`, so it was the Malware.Expert ModSecurity rule set, not LiteSpeed.

If the block returns, re-check the cPanel `Security` > `ModSecurity` toggle for `itmaity.info`. Do not disable ModSecurity server-wide.

## 1. Google Search generative AI control

Official doc: https://support.google.com/webmasters/answer/16908024

Direct link: https://search.google.com/search-console/settings/search-gen-ai

1. Open Search Console for `itmaity.info`.
2. Go to `Settings` > `Search generative AI`.
3. Confirm the choice is **Include my site's links and content in Search generative AI features**.
4. This is the default, but check it. If it is excluded, AI Overviews, AI Mode and Discover AI cannot show the site.
5. **Do not set it to Exclude.** Exclude removes the site from AI features and makes it ineligible for Favorites. If Favorites shows "No results", check this setting first.
6. Set the control on the **domain property** (`itmaity.info`). A URL-prefix child property can override the parent. Check that no child is set to Exclude.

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
3. If it appears, the site is eligible.

### If the Favorites tool shows "No results"

1. The GSC Search generative AI control must be **Include**. If it is Exclude, Favorites cannot list the site. This is the first thing to fix.
2. Set it on the **domain property** `itmaity.info`, not only a URL-prefix property. A child property set to Exclude can override the parent.
3. The site must be indexed. Run `site:itmaity.info`.
4. Publish or update one real page. The tool warns that sources not updated regularly may be unavailable.
5. Try both `itmaity.info` and `https://itmaity.info/` in the search box.
6. Wait 24 to 48 hours after changing the control. It is not instant.
7. Include is confirmed on the domain property. If the tool still shows "No results", the site is simply not in Google's source list yet. Favorites has no manual submission form.
8. Index the site first. Run URL Inspection on `https://itmaity.info/`, confirm the live test is 200, and request indexing again. The earlier batch 1 request happened while the WAF still blocked `Google-InspectionTool`.
9. Keep publishing real updates and check the tool again in one to two weeks.
10. Favorites is a user-selection feature. Eligibility is not a guarantee that it will appear. Do not promise it.

What is implemented:

- A deeplink in the site footer on every page: `https://www.google.com/preferences/favorites?q=itmaity.info`.
- A deeplink card on `/about/`.
- The deeplink is the official alternative to the JavaScript button. It avoids a third-party script, a cookie and the Lighthouse best-practices hit the script caused.

Optional upgrade: the standard JavaScript button from the official doc. If it is added, expect a `news.google.com` iframe cookie and a Lighthouse best-practices deduction.

## 3. Retrieval files and endpoints

- `/llms.txt`: curated index with the services, products, case studies, guides and company pages.
- `/llms-full.txt`: every service, product, case study and guide in one plain-text file, about 243 KB. This is the one URL to give an agent that needs the whole site.
- `/rss.xml`: the eighteen guides, newest first, linked in the head as `application/rss+xml`. This is a freshness and publication signal for Favorites and Discover. It is not a submission.
- `/<page>.md`: 69 markdown endpoints, with `rel="alternate" type="text/markdown"` on the matching HTML page.
- `robots.txt`: explicit groups for Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot and Applebot, plus GPTBot, ClaudeBot, Google-Extended and CCBot.
- `sitemap.xml`: 83 HTML URLs.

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
