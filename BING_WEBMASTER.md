# Bing Webmaster Tools setup

Status: Bingbot returns `HTTP/1.1 200` on `https://itmaity.info/contact/` as of 2026-12-07. The Malware.Expert ModSecurity captcha does not block Bingbot, so Bing can be set up before the WAF change.

Bing Webmaster Tools: https://www.bing.com/webmasters

## Recommended: import from Google Search Console

This is the fastest route. The Google domain property is already verified, so Bing can reuse it.

1. Open `https://www.bing.com/webmasters`.
2. Sign in with a Microsoft account.
3. Choose `Add a site`.
4. Pick `Import from Google Search Console`.
5. Authorize Bing to read the Search Console properties.
6. Select `itmaity.info`.
7. Confirm the site appears with a verified badge.
8. Open `Sitemaps` and confirm `https://itmaity.info/sitemap.xml` is listed. If it is not, add it manually.
9. Wait 24 to 48 hours for the first crawl and coverage data.

If the import fails because of the Google account or permissions, use the manual route.

## Manual add

1. Choose `Add a site`.
2. Enter `https://itmaity.info/`.
3. Pick a verification method:
   - `XML file`: download the Bing file and place it in `public/`, then build and deploy.
   - `Meta tag`: add the tag to `src/layouts/Layout.astro` in the `<head>`, then build and deploy.
   - `CNAME`: do not change DNS for this. The domain is already verified in Google and DNS changes need explicit approval.
4. Deploy the verification file or tag.
5. Click `Verify`.
6. Remove the verification file or tag only after Bing confirms the site. Keeping it is harmless.

## Submit the sitemap

1. Open `Sitemaps`.
2. Add `https://itmaity.info/sitemap.xml`.
3. Submit once. Do not submit `sitemap-index.xml`.
4. Confirm the status becomes `Success`.

The sitemap has 62 URLs.

## After verification

- `Crawl control`: leave the defaults. Do not lower the crawl rate.
- `URL submission`: the daily quota is limited, usually around 10 for a new site. Submit the priority pages first, not all 62:
  - `/`
  - `/contact/`
  - `/cctv-installation-raiganj/`
  - `/network-installation-raiganj/`
  - `/services/software-development/`
  - `/services/web-development/`
  - `/products/billing-software/`
  - `/products/pathology-lab-software/`
  - `/products/clinic-management-software/`
  - `/case-studies/the-health-care/`
- `Site Scan`: run it once and fix only real issues.
- `Site Explorer`: check the indexed URL count after 48 hours.
- `Bing Places`: separate from Webmaster Tools. Use the `LOCAL_SEO.md` checklist for the business listing.

## IndexNow (optional)

IndexNow tells Bing, Yandex and Seznam about changed URLs. It does not affect Google.

1. Generate a 32-character hex key.
2. Put the key in a text file named `<key>.txt` containing only the key.
3. Place it in `public/` so it is served at `https://itmaity.info/<key>.txt`.
4. Submit a POST to `https://api.indexnow.org/indexnow` with `host`, `key` and `urlList`.
5. Submit only pages that changed. Do not resubmit the whole site daily.

Do this only if the team will keep it updated. A stale key file is harmless but useless.

## Verify

```powershell
curl.exe -sI -A "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" "https://itmaity.info/contact/" | Select-Object -First 6
```

Expected: `HTTP/2 200` or `HTTP/1.1 200 OK`, no captcha redirect.

Then search Bing for `site:itmaity.info` after 48 hours. Do not expect every URL immediately.

## Do not

- Do not change DNS or the CDN for verification.
- Do not submit the sitemap repeatedly.
- Do not submit all 62 URLs through the daily quota at once.
- Do not disable ModSecurity just for Bing. Bingbot is already allowed.
- Do not treat Bing indexation as a Google substitute. Both matter.
