# Host and Search Console fixes

## 0. Site-wide bot challenge, 2026-12-21

The bot-protection interstitial is back, and it is now blocking **every URL**, not only the sitemap.

Evidence, checked live on 2026-12-21:

- `https://itmaity.info/sitemap.xml` returns `HTTP 200` with `Content-Type: text/html` and a 12 KB spinner page titled `One moment, please...`. It is not XML.
- The same spinner is returned to Googlebot and Google-InspectionTool user agents. Both get HTML, not the XML.
- Home, robots.txt, llms.txt, the blog and every service page return the same spinner.
- The response header is `Server: nginx/1.31.9` with a strict per-request CSP. The host stack changed: it was LiteSpeed before.

This is why Search Console shows `Couldn't fetch` and `Type: Unknown` for the sitemap. Google fetches an HTML challenge instead of XML. The sitemap file itself is fine: 83 URLs, well-formed, single urlset.

### Fix, in order

1. cPanel > Security > ModSecurity: check whether `itmaity.info` appears in the domain list at all. On 2026-12-21 the owner reported it does not appear, which confirms the challenge is **not** coming from cPanel ModSecurity. Skip the toggle; there is nothing to turn off there.
2. The spinner is the **Imunify360 bot WAF**. It is a separate product from ModSecurity, it runs at the server level, and it is managed by the host. There is no user toggle for it in cPanel, which is exactly why the domain does not appear in the ModSecurity list.
3. Raise a host ticket now. This is not optional and it cannot be fixed from cPanel. Use the wording below.
4. If the host exposes an Imunify360 interface in the cPanel sidebar, check it for a whitelist or a bot-protection setting for your account. Some hosts expose it, some do not.

Confirmed on 2026-12-21: the user-level Imunify360 panel shows only four tabs, Malware Scanner, Email, Proactive Defense and CMS WAF. None of them control the bot-check interstitial. The captcha and browser-protection settings are admin-side only (WHM, Imunify360 dashboard), which is why this needs the host. Send the host a screenshot of that panel alongside the ticket, so they can see the account is on the user view and cannot change it.
5. Verify with the curl below. The sitemap must return `<?xml` to the Googlebot user agent.
6. Only then, in Search Console: remove the stale sitemap row, submit `sitemap.xml` once, and wait 24 to 48 hours. Do not resubmit repeatedly; each attempt adds another stale row.

### Host ticket wording

> Subject: Imunify360 bot protection is blocking Googlebot on itmaity.info and aartisteelfurniture.com
>
> Your server's bot-protection interstitial ("One moment, please...") is being served to Googlebot and Google-InspectionTool for itmaity.info and aartisteelfurniture.com. Both domains return HTTP 200 with an HTML spinner instead of the real content, so Google cannot crawl either site. Google Search Console reports "Couldn't fetch" for the sitemap of itmaity.info.
>
> itmaity.info is a fully static website: no PHP, no login, no database, no admin panel, and no form handler. There is nothing on it for a web attack to target, so the bot-check provides no security benefit there.
>
> Please whitelist verified bots (Googlebot, Bingbot) and Google's published IP ranges for these two domains, or disable the bot-check for them. Do not disable Imunify360 server-wide; other domains that run PHP can keep their protection.
>
> For verification, this request must return the real content and not the spinner:
> `curl -s -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" https://itmaity.info/sitemap.xml | head -c 60`

The static-site argument and the fact that two domains on the same account are affected make this an easy ticket for the host to action without weakening anything that matters.

### Verify

```bash
curl -s -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" https://itmaity.info/sitemap.xml | head -c 60
```

Expected output starts with `<?xml`. A spinner means the block is still active.

### Urgency

This is site-wide, not a sitemap problem. While the challenge is active, Googlebot cannot crawl any page on itmaity.info, which pauses indexing for the whole domain. Fix the WAF before any other SEO work.

### Why itmaity.com is not affected

Checked on 2026-12-21 with the Googlebot user agent:

| Site | Resolves to | Googlebot receives |
|---|---|---|
| itmaity.com | 160.153.0.37 (GoDaddy, behind Cloudflare) | The full 981 KB page. No spinner. |
| aartisteelfurniture.com | 65.21.215.19 (s6519) | The spinner page. |
| itmaity.info | 65.21.215.19 (s6519) | The spinner page. |

So the challenge is not specific to itmaity.info. It is the host bot-check on the s6519 cPanel account, and it hits every site pointed directly at 65.21.215.19. itmaity.com escapes only because it moved to GoDaddy with Cloudflare in front.

aartisteelfurniture.com is affected too. Check its Search Console; it will likely show the same crawl failure.

### Final diagnosis, 2026-12-21: crawl demand, confirmed with the Search Console API

The Search Console API was queried directly for all three properties on the same server (65.21.215.19, same nameservers ns1/ns2.dnspark.in, same robots.txt structure):

- aartisteelfurniture.com/sitemap.xml: submitted 2026-12-16 07:45, **last_downloaded 2026-12-21 06:44 (today)**, Valid, 53 URLs, 0 indexed of them.
- shritijewellers.com/sitemap.xml: last_downloaded 2026-12-15, Valid, 49 URLs.
- itmaity.info/sitemap.php: submitted 2026-12-21 06:55, status **pending**, last_downloaded null, retries in progress.

Page-level data for itmaity.info:

- Home page: Submitted and indexed, last crawled 2026-12-11, 81 impressions and 2 clicks in 28 days, average position 7.1.
- services/mobile-apps-india: Submitted and indexed, last crawled 2026-12-10, Breadcrumbs rich result passing.
- Many blog, case-study and service pages showing impressions in search.

Conclusion: nothing technical is broken. DNS resolves identically through Google's own resolver, robots.txt allows Googlebot, the sitemap file is complete valid XML served with the right content type and reachable from external networks, and Google's fetcher demonstrably works on this server (it re-read the aartisteelfurniture.com sitemap hours earlier). The failure matches the two causes Google documents and John Mueller confirmed in October 2026 for technically perfect sitemaps: host load and, chiefly for a new property, crawl demand. Google deprioritizes the sitemap fetch for a three-week-old site with a small indexed footprint while it happily re-reads the older, larger sites on the same server. No ticket can change this; more crawl activity and more indexed pages do.

Actions: leave the pending sitemap.php row alone (Google retries for a few days after submission), never resubmit more rows, request indexing for the unindexed pages to raise crawl activity, and watch the row through the API rather than the UI.

### Historical note: the front-proxy theory

The sitemap is now served through PHP (`sitemap.php`, matching the aartisteelfurniture.com mechanism). Comparing the same URL from inside the server and from outside settles where the challenge lives:

From the cPanel terminal (bypasses the front layer):

```
server: LiteSpeed
x-powered-by: PHP/8.3.38
content-type: application/xml; charset=utf-8
```

Body starts with `<?xml`. The site serves the sitemap perfectly.

From outside:

```
server: nginx/1.31.9
content-type: text/html
content-security-policy: default-src 'none'; script-src 'nonce-...'
cache-control: private, no-cache, no-store, must-revalidate, max-age=0
```

Body is the "One moment, please..." spinner.

So the stack is an nginx front proxy in front of LiteSpeed. The bot-challenge fires at the nginx layer, before the request reaches LiteSpeed. No change on the site side, PHP or otherwise, can bypass it, because the request is answered before it arrives.

This is also strong evidence for the host ticket: the site demonstrably serves the correct XML with the right content type, and the challenge is injected by their front layer. There is nothing on the site to fix.

### Update, 2026-12-21 later: the sitemap is publicly fetchable

Fetching `https://itmaity.info/sitemap.xml` from a network outside the owner's connection returned the complete, valid XML: all 83 URLs, correct namespace and lastmod values, including every page added on 2026-12-07 and 2026-12-08.

So the blanket-block theory is wrong. The site is fetchable, the file is correct, and the spinner seen from the owner's network was the bot-check challenging that specific IP, which is expected for an unverified client. The challenge is intermittent and fingerprint based: some external clients pass it, some do not, and Google's fetchers are currently among those that do not.

### The refined diagnosis: XML file requests are challenged, HTML pages are not

The evidence now points to a rule that targets `.xml` file requests:

- Googlebot crawls the HTML pages fine. The home page is confirmed indexed and page URL Inspection works.
- Fetching the sitemap.xml file fails in Google, five attempts, and URL Inspection of that URL fails immediately every time.
- aartisteelfurniture.com sits on the same server and its sitemap shows Success in its own Search Console. Its sitemap is generated by WordPress and served by PHP, so it is not a static `.xml` file on disk.
- itmaity.info's sitemap is a static `.xml` file on disk, and it is the only URL type that fails.
- itmaity.com is on a different host entirely and is unaffected.

This fits a sensitive-file protection rule: many WAF rule sets block or challenge requests for `.xml` files, treating them as configuration or data files. An HTML page passes, a static `.xml` file is challenged.

### Confirming test the owner can run on a phone

On a phone using mobile data, not the office Wi-Fi:

1. Open `https://itmaity.info/blog/seo-cost-india/`. Expect the page to load.
2. Open `https://itmaity.info/sitemap.xml`. Expect the "One moment, please..." spinner.

If the page loads and the sitemap spins, the `.xml` rule is confirmed and the ticket below is the fix.

### Host ticket wording, updated

> Subject: Sitemap requests for .xml files are being blocked by the WAF on itmaity.info
>
> Your server is challenging requests for `.xml` files on itmaity.info while serving the HTML pages normally. The sitemap at https://itmaity.info/sitemap.xml is a valid XML file with 83 URLs, but requests for it return the "One moment, please..." interstitial instead of the XML. Google Search Console therefore reports "Couldn't fetch" for the sitemap, and the 83 URLs it lists cannot be discovered.
>
> HTML pages on the same domain are served normally to the same clients, which points to a rule targeting `.xml` file requests rather than a general block. A WordPress site on the same server, aartisteelfurniture.com, has a working sitemap because its sitemap is generated by PHP rather than served as a static file.
>
> Please exempt https://itmaity.info/sitemap.xml from the rule that challenges `.xml` requests, or allowlist the sitemap path. itmaity.info is a fully static site with no PHP, no login and no database, so this exemption carries no risk.

This is the runbook for the two server-side blockers. Both need the cPanel or Search Console login, so the commands are ready but not executed here.

## 1. The 307 captcha block (Malware.Expert ModSecurity)

### What happens

A request with the `Google-InspectionTool` user agent, or a browser-like GET, gets a 307 redirect to:

```text
https://recaptcha.cloud/?template=cpg&server=...&ip=...&host=itmaity.info&url=/contact/
```

`recaptcha.cloud` redirects to `malware.expert/recaptcha/`, so this is the Malware.Expert ModSecurity ruleset, not LiteSpeed's built-in CAPTCHA. Googlebot is on the ruleset's good-bot list and gets 200. `Google-InspectionTool`, which Search Console URL Inspection uses, is not, so it is challenged.

This is a domain-level ModSecurity setting. It is not an Astro, `.htaccess` or DNS problem, and it does not need a host ticket.

### Fix A: turn ModSecurity off for itmaity.info (cPanel, reversible)

The site is static: no PHP, no login, no CMS, no database. The contact form is `mailto:`. ModSecurity adds almost nothing here, and the rule is currently challenging normal browser-like requests too.

1. Log in to cPanel.
2. Open `Security` > `ModSecurity`.
3. Find `itmaity.info`.
4. Toggle it `OFF`.
5. Wait a few seconds.

This is scoped to the one domain and can be toggled back on at any time.

### Verify

From Windows PowerShell, in a small batch only:

```powershell
curl.exe -sI -A "Google-InspectionTool" "https://itmaity.info/contact/" | Select-Object -First 8
curl.exe -sI -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" "https://itmaity.info/contact/" | Select-Object -First 8
```

Expected: `HTTP/2 200`, no `location: https://recaptcha.cloud/...`.

Confirmed 2026-12-07: after the toggle, `Google-InspectionTool`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot` and `Claude-SearchBot` all return 200.

Do not run a full 62-URL sweep. Check two or three URLs.

### Should it stay off?

Yes, for this domain. The site is static: no PHP, no login, no database, no admin panel, and the contact form is `mailto:`. ModSecurity mostly blocks scanners here, while it also blocks `Google-InspectionTool` and the AI crawlers. Leaving it off is a low-risk trade for a static site.

If you turn it back on, expect the 307 and the TLS resets to return unless a targeted exclusion is added for `Google-InspectionTool` and the AI user agents. That needs WHM root or the Malware.Expert whitelist, not a cPanel user.

Do not disable ModSecurity server-wide. Only this one domain. If the host re-enables it during a migration or support change, re-run the small curl check.

### Fix B: keep ModSecurity on and skip URL Inspection

Googlebot already gets 200, so the site is still crawlable. The block only affects `Google-InspectionTool` and some AI crawlers. If you would rather not disable the WAF:

1. Submit the sitemap once.
2. Keep the internal links and the 62-URL sitemap as the discovery path.
3. Check indexing with a `site:itmaity.info` search after 48 hours.
4. Use Bing Webmaster Tools and IndexNow for faster non-Google discovery.
5. Do not wait on URL Inspection for this release.

### Fix C: targeted exclusion (needs WHM root)

If ModSecurity must stay on and URL Inspection must work, the exact rule ID has to be excluded for `Google-InspectionTool`, or the user agent added to the Malware.Expert whitelist. That needs WHM or root, not a cPanel user. This is optional. Fix A or Fix B is enough.

### If Fix A does not stop the 307

Run the check again. If the redirect still comes from `recaptcha.cloud`, the host also has a server-level LiteSpeed CAPTCHA. In that case, ask the host only for this: add `Google-InspectionTool` to the LiteSpeed CAPTCHA bot whitelist for `itmaity.info`. Do not disable the server CAPTCHA globally.

## 2. Search Console sitemap row

The row still shows `Submitted Dec 5, 2026`, "Couldn't fetch", and no Last read. That row is stale.

1. Open Search Console for the `itmaity.info` Domain property.
2. Go to `Indexing` > `Sitemaps`.
3. Remove the existing `sitemap.xml` row.
4. Wait a minute.
5. Submit `https://itmaity.info/sitemap.xml` again.
6. Open the row and confirm the status changes to "Success" and a Last read date appears. This can take 24 to 48 hours.

Do not submit `sitemap-index.xml`. This site uses one manual `sitemap.xml` with 62 URLs.

## 3. URL Inspection order

Do this only after Fix A or Fix C. If you chose Fix B, skip this section and use the sitemap plus `site:itmaity.info` instead.

1. Inspect `https://itmaity.info/`.
2. Confirm "URL is on Google" or request indexing.
3. Inspect `/contact/`, `/cctv-installation-raiganj/`, `/services/software-development/`, `/products/billing-software/` and `/case-studies/the-health-care/`.
4. Request indexing for the pages that are not yet indexed. Do not request all 62 at once.
5. Check `https://itmaity.info/llms.txt` and one markdown URL in a browser, for example `https://itmaity.info/services/web-development.md`, to confirm they are served as text.

## 4. Robots and sitemap checks

```powershell
curl.exe -s "https://itmaity.info/robots.txt"
curl.exe -sI "https://itmaity.info/sitemap.xml" | Select-Object -First 6
curl.exe -sI "https://itmaity.info/llms.txt" | Select-Object -First 6
```

Expected:

- `robots.txt` contains the Google, OpenAI, Perplexity, Claude, Bing and Apple groups plus the sitemap line.
- `sitemap.xml` returns 200 and `application/xml`.
- `llms.txt` returns 200 and `text/plain`.

## 5. What not to do

- Do not disable ModSecurity server-wide. Only toggle it for `itmaity.info`.
- Do not add `SecRuleEngine Off` to `.htaccess` unless you test it and keep a backup. The cPanel toggle is safer.
- Do not add a wildcard allowlist.
- Do not run a 62-URL curl sweep.
- Do not resubmit the sitemap repeatedly. Remove, submit once, then wait.
- Do not change DNS or the CDN for this fix.

## 6. When it is done

Record the date, the host ticket number and the first successful Google fetch in `SEO_TRACKER.md`. Then move to the GBP and citation checklist in `LOCAL_SEO.md`.
