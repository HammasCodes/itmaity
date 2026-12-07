# Host and Search Console fixes

This is the runbook for the two server-side blockers. Both need the cPanel or Search Console login, so the commands are ready but not executed here.

## 1. The 307 reCAPTCHA block

### What happens

A request with the `Google-InspectionTool` user agent, or a browser-like GET, gets a 307 redirect to:

```text
https://recaptcha.cloud/?template=cpg&server=...&ip=...&host=itmaity.info&url=/contact/
```

A real Googlebot user agent gets 200. The redirect comes from the host WAF (Imunify360 captcha), not from the Astro build or `.htaccess`. It blocks Search Console "Request indexing" and URL Inspection.

### What to ask the host

Open a ticket with the host, or use the Imunify360 panel if the cPanel plan exposes it. Ask for this, in these words:

> Please allowlist the Google crawler and inspection traffic for itmaity.info so it is not sent to the Imunify360 captcha:
> - `Googlebot`
> - `Google-InspectionTool`
> - `GoogleOther`
> - `Google-Extended`
> - `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `Claude-SearchBot`, `Bingbot`, `Applebot`
>
> Use the published Google and Bing IP ranges, not only the user agent. Do not disable the captcha for general visitors.

If the host asks for a narrower change, allowlist the Google IP ranges for `itmaity.info` only. Do not turn the WAF off site-wide.

### If the cPanel has an Imunify360 whitelist

The exact menu name varies by host. Look for `Imunify360`, `Firewall`, `Whitelist` or `Allowlist`.

1. Add the Google crawler IP ranges for `itmaity.info`.
2. Add the named user agents if the panel supports user-agent rules.
3. Save and wait for the rule to apply.
4. Do not add a general `*` rule.

### Verify

From Windows PowerShell, in a small batch only:

```powershell
curl.exe -sI -A "Google-InspectionTool" "https://itmaity.info/contact/" | Select-Object -First 8
curl.exe -sI -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" "https://itmaity.info/contact/" | Select-Object -First 8
```

Expected after the fix: `HTTP/2 200`, no `location: https://recaptcha.cloud/...`.

Do not run a full 62-URL sweep. The host rate limit will trip and the result will be noise. Check two or three URLs.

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

Do this only after the 307 is fixed.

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

- Do not disable the WAF or captcha for all visitors.
- Do not add a wildcard allowlist.
- Do not run a 62-URL curl sweep.
- Do not resubmit the sitemap repeatedly. Remove, submit once, then wait.
- Do not change DNS or the CDN for this fix.

## 6. When it is done

Record the date, the host ticket number and the first successful Google fetch in `SEO_TRACKER.md`. Then move to the GBP and citation checklist in `LOCAL_SEO.md`.
