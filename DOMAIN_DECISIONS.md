# Domain roles and the itmaity.in decision

## Roles

- `itmaity.com`: national commercial authority. Software, web, apps, products, national service pages and the .com case studies.
- `itmaity.info`: local and field-qualified demand. CCTV, LAN/Wi-Fi, computer hardware, on-site support/AMC, Raiganj and North Bengal service pages, local product angles, locations and local guides.
- `itmaity.in`: currently a separate national commercial site. It should not compete with `.com`.

## Live state checked 2026-12-05

- `http://itmaity.in/` returns `301` to `https://itmaity.in/`.
- `https://itmaity.in/` returns `200`.
- `https://www.itmaity.in/` returns `200` with no redirect to the apex.
- The live title is `ITMAITY | Premier IT Software & Web Development Company Kolkata & PAN India`.
- The site is a national commercial site, close to the `.com` positioning. It is not a local field site.

## Decision

**Recommended: 301 every `itmaity.in` URL to the matching `itmaity.com` URL, including the `www` host.**

Reasons:

- `.com` is the national commercial authority. A second national site on `.in` competes with it for the same queries.
- `.info` is the local and field site. Redirecting `.in` to `.info` would send national commercial traffic to the wrong site.
- A path-preserving 301 keeps any existing links and bookmarks working.
- A `www` host that returns 200 is a duplicate. The redirect must cover `www.itmaity.in` as well as the apex.

Do not redirect `.in` to `.info`. Do not add this block to the `.info` `.htaccess`.

## Before applying the redirect

1. Export the `.in` URLs from Google Search Console and Bing Webmaster Tools.
2. Check the `.in` backlink profile in the SEO tool the owner uses.
3. Map each `.in` URL to the closest `.com` URL. If there is no close match, send it to the `.com` home rather than a 404.
4. Keep the export and the mapping in the `.com` project folder.
5. Confirm the `.com` pages that will receive the redirects are live and return 200.

## Implementation

If `.in` is an addon domain or a separate cPanel account, use cPanel **Domains > Redirects** or add this block at the top of the `.in` document root `.htaccess`, before any WordPress rules:

```apache
# ---- ITMAITY .in to .com ----
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_HOST} ^(www\.)?itmaity\.in$ [NC]
  RewriteRule ^ https://itmaity.com%{REQUEST_URI} [R=301,L]
</IfModule>
# ---- end ITMAITY .in to .com ----
```

If the host uses a different panel, use the registrar or panel redirect feature. The rule is the same: `itmaity.in` and `www.itmaity.in` to `https://itmaity.com` with the path preserved.

## Verify after applying

```powershell
curl.exe -sI http://itmaity.in/
curl.exe -sI https://itmaity.in/
curl.exe -sI https://www.itmaity.in/
curl.exe -sI https://itmaity.in/an-old-page/
```

Each should return `301` with a `Location` on `https://itmaity.com`, and the old path should be preserved.

Then check that the `.com` destination returns `200`:

```powershell
curl.exe -sI https://itmaity.com/
```

## Status

Not applied. The live `.in` site still returns 200, and `www.itmaity.in` still returns 200 without a redirect. Applying the change needs the owner's approval and access to the `.in` cPanel or DNS panel. No DNS or `.htaccess` changes were made from this repository.
