# cPanel deployment checklist: Round Two build

Use this for the 2026-12-07 build. The zip is already built and validated.

## Preflight

Local file:

```text
C:\Users\91639\OneDrive\Documents\ITMAITY\itmaity-deploy.zip
```

- Size: 8,994,469 bytes
- SHA256: `088BF48BCDDE528D607905A671D4231154B0611A165D0F8D2EFB485133A1DA78`
- Entries: 420
- HTML: 85 (84 pages plus `404.html`)
- Markdown: 69
- `llms-full.txt`: 243,237 bytes
- `rss.xml`: 18 items
- Sitemap: 83 URLs
- `.htaccess`: none in the zip

Check the local file before uploading:

```powershell
Get-Item itmaity-deploy.zip | Select-Object Length
Get-FileHash itmaity-deploy.zip -Algorithm SHA256
```

If OneDrive is still syncing, wait until the size matches. A partial zip extracts badly.

## What this deploy changes

- Adds 52 markdown endpoints at the root and inside `services/`, `products/`, `case-studies/` and `blog/`.
- Adds `llms.txt` and `llms-full.txt`.
- Adds the AI crawler groups to `robots.txt`.
- Adds the 24 answer blocks, employee schema and AboutPage person list.
- Adds `FAQPage` schema to service, product, field, location and blog pages.
- Adds the Google Favorites deeplink to the footer and About page.
- Adds `/rss.xml` with the thirteen guides and links it in the head.
- Adds the West Bengal commercial pages: digital marketing, software development guide, website cost guide and digital marketing cost guide.
- Adds five India service pages: mobile apps, SEO services, hire developers, ERP and CRM, each anchored to Raiganj and West Bengal in the title and intro.
- Adds three more India service pages: AI development, WordPress and Shopify.
- Adds four India cost guides: software development, mobile apps, digital marketing and website development.
- Adds answer blocks to every case study, sector, location and guide page, and to the four hubs.
- Adds internal linking: sibling service blocks, an India services strip on home and about, and a "Services used" block on every case study.
- Adds five new guides: AI automation cost, custom vs ready-made software, website maintenance cost, GST billing for a retail shop, and SEO cost in India.
- Adds price-intent FAQs to the four field pages and all five product pages.
- Preloads the JetBrains Mono font in the head, which removes the header font-swap layout shift on every page.
- Raises `sitemap.xml` to 83 URLs.

## 1. Upload

**[cPanel File Manager]**

1. Open `/home/illyeqcr/itmaity.info/`.
2. Upload `itmaity-deploy.zip` into that folder. Do not unzip it in File Manager.
3. Wait until the upload shows the full 8.6 MB.

## 2. Extract on the server

**[cPanel Terminal]**

```bash
cd ~/itmaity.info
cp -a .htaccess .htaccess.bak.20261207
rm -rf _astro
unzip -o itmaity-deploy.zip
chmod -R 755 .
rm itmaity-deploy.zip
ls -la
```

Notes:

- `rm -rf _astro` removes the old hashed assets so the new HTML cannot load a stale bundle.
- `unzip -o` overwrites `index.html`, `robots.txt`, `sitemap.xml` and `llms.txt`.
- Never delete or overwrite `.htaccess`, `php.ini`, `.user.ini`, `.well-known` or `cgi-bin/`.
- If `unzip` is missing, use File Manager's Extract action on the uploaded zip instead.

## 3. Verify the site

Run a small batch only. Do not sweep all 62 URLs.

```bash
curl -sI https://itmaity.info | head -8
curl -sI https://itmaity.info/services/mobile-apps/ | head -1
curl -sI https://itmaity.info/products/hospital-management-software/ | head -1
curl -sI https://itmaity.info/case-studies/the-health-care/ | head -1
```

Expected: `HTTP/2 200` and `content-type: text/html`.

Check the new text endpoints:

```bash
curl -sI https://itmaity.info/services/web-development.md | head -8
curl -sI https://itmaity.info/llms-full.txt | head -6
curl -sI https://itmaity.info/rss.xml | head -6
curl -sI https://itmaity.info/services/digital-marketing/ | head -1
curl -s https://itmaity.info/llms.txt | head -5
curl -s https://itmaity.info/robots.txt | head -14
curl -s https://itmaity.info/sitemap.xml | grep -o "<loc>" | wc -l
```

Expected:

- The `.md` URL returns 200 and `content-type: text/markdown` or `text/plain`.
- `llms.txt` starts with `# ITMAITY`.
- `robots.txt` shows the Google, OpenAI, Perplexity, Claude, Bing and Apple groups.
- The sitemap count is `62`.

## 4. Fix the `.md` MIME type

Confirmed on 2026-12-07: LiteSpeed serves `.md` as `application/octet-stream`, so the browser downloads the file instead of showing it. Apply this once.

Check the header first:

```bash
curl -sI https://itmaity.info/services/web-development.md | grep -i content-type
```

If it says `application/octet-stream`, back up `.htaccess` and append the block:

```bash
cd ~/itmaity.info
cp -a .htaccess .htaccess.bak.md-mime
cat >> .htaccess <<'EOF'

# ---- ITMAITY markdown MIME ----
AddType text/markdown .md
AddCharset UTF-8 .md
# ---- end ITMAITY markdown MIME ----
EOF
```

Verify:

```bash
curl -sI https://itmaity.info/services/web-development.md | head -8
curl -sI https://itmaity.info/index.md | head -8
```

Expected: `content-type: text/markdown` and `content-length` unchanged. The body is the same 3,471 bytes.

If the site returns 500, restore the backup:

```bash
cp -a .htaccess.bak.md-mime .htaccess
```

The cPanel MIME Types UI also works: type `text/markdown`, extension `md`. `text/plain` is acceptable if `AddType` is not allowed, but not `application/octet-stream`.

## 5. Browser check

Hard refresh and open:

- `/`
- `/services/mobile-apps/`
- `/products/hospital-management-software/`
- `/case-studies/the-health-care/`
- `/services/web-development.md`

Check the home hero, one product card, one team card, the console and the mobile menu. The `.md` URL should show plain markdown, not HTML.

## 6. Rollback

If the deploy breaks the site, rebuild the previous commit locally. Do not force-push.

```powershell
cd C:\Users\91639\OneDrive\Documents\ITMAITY
git checkout 8be3e72
npm ci
npm run build
Compress-Archive -Path dist\* -DestinationPath itmaity-rollback.zip -Force
git checkout main
```

Upload `itmaity-rollback.zip`, then:

```bash
cd ~/itmaity.info
rm -rf _astro
unzip -o itmaity-rollback.zip
chmod -R 755 .
rm itmaity-rollback.zip
```

If only the MIME change broke the site, restore `.htaccess` from the dated backup instead.

## 7. After the deploy

1. Record the deploy date and checksum in `SEO_TRACKER.md`.
2. Run the WAF allowlist and Search Console steps in `HOST_FIXES.md`.
3. Do not resubmit the sitemap more than once.
4. Check the live `robots.txt` and `llms.txt` in a browser.

## Do not

- Do not upload the zip into a subfolder.
- Do not unzip over `php.ini`, `.user.ini`, `.well-known` or `cgi-bin/`.
- Do not run `rm -rf` on the docroot.
- Do not add a wildcard WAF allowlist.
- Do not run a full 62-URL curl sweep.
