# ITMAITY site: deployment handoff

Last updated 2026-11-27. Live at https://itmaity.info (cPanel, user `illyeqcr`, host s6519, LiteSpeed). Docroot `/home/illyeqcr/itmaity.info/`.

## Project
Multipage static Astro 7 site (React islands, Tailwind 4, GSAP, Lenis). No backend, DB or .env. `npm run build` outputs 67 HTML pages plus 52 markdown endpoints in `dist/` (`_astro/`, favicons, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `rss.xml`, `_headers`). Contact form is `mailto:` only. Hero video streams from CloudFront. `astro.config.mjs` has `site: 'https://itmaity.info'`.

## Current server state (deployed 2026-11-21)
- `index.html`, `_astro/`, `favicon.ico`, `favicon.svg`, `_headers` (inert on Apache/LiteSpeed).
- `.htaccess` = cPanel's original 892-byte PHP-handler rules + an appended block between `# ---- ITMAITY static site rules ----` and `# ---- end ITMAITY rules ----` (nosniff, referrer-policy, immutable cache for static assets, 1-day favicon cache, deflate, avif/webp MIME).
- `.htaccess.bak` = backup of the original. `php.ini`, `.user.ini`, `cgi-bin/`, `.well-known/` are cPanel-managed: never touch.
- Verified by curl: HTTP/2 200, html 293,347 bytes, nosniff + referrer-policy, `_astro` assets `immutable`.

## Redeploy (same method as ITMAITY-HRMS)
1. **[Local PowerShell]** `cd C:\Users\91639\OneDrive\Documents\ITMAITY; npm run build; Compress-Archive -Path dist\* -DestinationPath itmaity-deploy.zip -Force`
2. **[cPanel File Manager]** upload the zip into `itmaity.info`.
3. **[cPanel Terminal]**
   ```bash
   cd ~/itmaity.info
   rm -rf _astro index.html
   unzip -o itmaity-deploy.zip
   chmod -R 755 .
   rm itmaity-deploy.zip
   ls -la
   ```
4. **Verify** `curl -sI https://itmaity.info | head -15` (expect 200, text/html, nosniff).

Rules: never overwrite `.htaccess` (only append, back it up first); File Manager and Terminal run as different OS users, so on "Permission denied" try the other; "One moment, please..." from curl is the Imunify360 bot WAF, not a failed deploy.

## Decisions and status (2026-11-27)
- itmaity.info is **PRODUCTION**. Do NOT add noindex.
- Browser check done by the user: hero video, animations, console all fine.
- Local `itmaity-deploy.zip` deleted and gitignored; build a fresh one for each deploy.
- Server `_headers` (inert) and `.htaccess.bak` (rollback copy) are intentionally LEFT in place: zero risk, and the site must never break. Only remove if the user explicitly asks.
- No open items.

## Master prompt for a new session
> I'm working on ITMAITY (`C:\Users\91639\OneDrive\Documents\ITMAITY`), a static Astro 7 one-page site, already deployed to https://itmaity.info on cPanel (docroot `/home/illyeqcr/itmaity.info`). Read `DEPLOYMENT.md` and your memory files first; the deploy is DONE and verified, so do not redeploy or re-plan it. Never overwrite `.htaccess`, `php.ini`, `.user.ini`, `.well-known` or `cgi-bin` on the server; only append to `.htaccess` after backing it up. For any server work, label commands **[Local PowerShell]**, **[cPanel Terminal]** or **[cPanel File Manager]**, keep changes additive and production-safe, and add a verify step after each. Our method is build locally, zip `dist/` contents, upload via File Manager, extract with `unzip -o` in the cPanel Terminal, `chmod -R 755 .`. Sibling reference: `../ITMAITY-HRMS/HANDOFF.md`. itmaity.info is PRODUCTION (never add noindex), the browser check is done, no open items; the site must never break, so back up before any server change. My task now: <describe task>.

## Update 2026-12-03: redeployed to itmaity.info (verified on server: canonical https://itmaity.info/, GA4 tag G-0KZ9FVNP9N in src/layouts/Layout.astro). Includes Network section (src/components/Network.astro, links itmaity.com and itmaity.in) and favicon-m.png. Server index.html.bak is the pre-deploy page. itmaity.in is a separate site in ~/itmaity.in (favicon edited in place, index.html.bak kept). GA Realtime confirmed in Chrome 2026-12-03 (Brave blocks it).

Search Console: Domain property itmaity.info verified via DNS TXT (cPanel Zone Editor) on 2026-12-03; keep that record. Also server file google4d248ce24b24b1a5.html (copy in public/); keep it. `sitemap.xml`, `robots.txt` and `llms.txt` are now in `public/` and in `dist/`.

## Update 2026-12-07: Round Two build

- 67 HTML pages, 52 markdown endpoints, 66 sitemap URLs, AI crawler groups in `robots.txt`, `llms.txt`, `llms-full.txt`, `rss.xml`, 24 answer blocks, `FAQPage` schema and `rel="alternate"` markdown links.
- Deploy method is unchanged. The zip now also contains `.md` files at the root and inside `services/`, `products/`, `case-studies/` and `blog/`.
- After extraction, verify:
  ```powershell
  curl.exe -sI https://itmaity.info | Select-Object -First 8
  curl.exe -sI https://itmaity.info/services/web-development.md | Select-Object -First 6
  curl.exe -s https://itmaity.info/llms.txt | Select-Object -First 5
  ```
  The `.md` URL should return `content-type: text/markdown`.
- Do not run a full 62-URL sweep. The host WAF rate limit will trip.
- The WAF and Search Console steps are in `HOST_FIXES.md`.
- Deployed live on 2026-12-07 from commit `374905b`. Home 200, 221,671 bytes. LiteSpeed served `.md` as `application/octet-stream`; fixed by appending `AddType text/markdown .md` and `AddCharset UTF-8 .md` to `.htaccess` after `cp -a .htaccess .htaccess.bak.md-mime`. The `.md` URL now returns `text/markdown`.
