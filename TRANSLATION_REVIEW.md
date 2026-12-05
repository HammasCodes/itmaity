# Translation and native review workflow

Current state: English is complete at 62 indexable pages. No localized page is built, linked, sitemapped or given hreflang. The language switcher is hidden because no alternate has passed review.

## Locales

| Code | Language | Native name | Script font | Hreflang | Current status |
|---|---|---|---|---|---|
| en | English | English | Plus Jakarta Sans | en | Published source |
| bn | Bengali | বাংলা | Noto Sans Bengali | bn | Draft, no page built |
| hi | Hindi | हिन्दी | Noto Sans Devanagari | hi | Draft, no page built |
| ta | Tamil | தமிழ் | Noto Sans Tamil | ta | Draft, no page built |
| te | Telugu | తెలుగు | Noto Sans Telugu | te | Draft, no page built |
| mr | Marathi | मराठी | Noto Sans Devanagari | mr | Draft, no page built |
| gu | Gujarati | ગુજરાતી | Noto Sans Gujarati | gu | Draft, no page built |
| kn | Kannada | ಕನ್ನಡ | Noto Sans Kannada | kn | Draft, no page built |

All eight codes have ISO 639-1 language codes, so the hreflang values are valid. The six scheduled languages without ISO 639-1 codes, Bodo, Dogri, Konkani, Maithili, Manipuri and Santali, are out of this phase.

All seven non-English locales are already in the code registry, the font map, the hreflang logic and the sign-off table. None is reviewed, so none is built, linked, sitemapped or given hreflang.

## Launch order and page tiers

Bengali and Hindi are the first two locales because they cover the largest local audience. When their reviews arrive, translate all 62 pages.

Tamil, Telugu, Marathi, Gujarati and Kannada start with the core pages, then expand:

### Tier 1: core pages

- `/`
- `/services/`
- The eight `/services/<slug>/` pages
- The four field pages: `/cctv-installation-raiganj/`, `/network-installation-raiganj/`, `/computer-hardware-raiganj/`, `/it-support-amc-raiganj/`
- `/field-projects/`
- `/products/`
- The five `/products/<slug>/` pages
- `/case-studies/`
- `/about/`
- `/contact/`

### Tier 2: proof pages

- The 23 `/case-studies/<slug>/` pages
- The four `/sectors/<slug>/` pages

### Tier 3: local and editorial pages

- `/locations/siliguri/`, `/locations/malda/`, `/locations/balurghat/`
- `/blog/` and the six `/blog/<slug>/` guides
- `/privacy/`

A locale can launch after Tier 1 is reviewed if the owner wants an earlier release. Do not build a partial locale that links to English pages without saying so. Do not put a draft locale in hreflang or the sitemap.

## Translation progress

| Locale | Tier 1 reviewed | Tier 2 reviewed | Tier 3 reviewed | Status |
|---|---|---|---|---|
| bn | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| hi | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| ta | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| te | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| mr | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| gu | 0 / 24 | 0 / 27 | 0 / 11 | Draft |
| kn | 0 / 24 | 0 / 27 | 0 / 11 | Draft |

The counts are the English source pages. A translated page counts only after the reviewer signs it in the table below.

## Status rules

- `draft`: not built, not linked, not in the sitemap, no hreflang.
- `reviewed`: built, linked, in the sitemap and in hreflang.
- `published`: same as reviewed, and the page is also listed as the current live translation.

Do not auto-index a machine translation. A locale stays `draft` until a native speaker has reviewed the page and signed it off below.

## Reviewer requirements

- The reviewer reads the target language as a native or near-native speaker.
- The reviewer checks the page copy, the metadata, the FAQs, the numbers, the client names and the contact details.
- The reviewer confirms that no English sentence was left in place by accident.
- The reviewer confirms that the glossary terms are used consistently.
- The reviewer confirms that the page does not add a claim that the English page does not make.
- The reviewer signs off page by page, not only the locale home page.

## Per-page review checklist

- [ ] H1 and section headings read naturally, not word-for-word from English.
- [ ] Title and description are unique and describe the same page as the English source.
- [ ] The first 40 to 60 words answer the page question in the target language.
- [ ] Every number, date, phone number, email and address matches the English source.
- [ ] Client names, product names, `ITMAITY`, `CCTV`, `LAN`, `Wi-Fi`, `AMC`, `GST`, `Raiganj`, `Uttar Dinajpur` and `West Bengal` follow the glossary.
- [ ] URLs, schema types, `@id` values and image paths are unchanged.
- [ ] Internal links point to the correct localized page or to the English page when the localized page is still draft.
- [ ] The language switcher points to reviewed pages only.
- [ ] `lang` and `dir` are correct. All eight locales are left-to-right.
- [ ] The script font renders without a flash of the wrong font.
- [ ] No unsupported claim, price, review, rating, award or client result was added.

## Glossary

These terms stay unchanged in every locale:

- ITMAITY
- CCTV
- LAN
- Wi-Fi
- AMC
- GST
- Raiganj
- Uttar Dinajpur
- West Bengal
- Product names: ITMAITY Billing Software, ITMAITY Pathology Lab Software, ITMAITY Clinic Management Software, ITMAITY Hospital Management Software, ITMAITY AI Booking Agent
- Client names
- URLs and email addresses
- Schema.org types

Translate the surrounding sentence, not the term. For example, keep `CCTV` in Latin script inside a Bengali sentence.

## Technical workflow

1. Translate the English source into a draft content file or a localized route. Do not build the route yet.
2. Add a record to `src/i18n/translations.ts` with the English path, the locale, the localized href and `status: 'draft'`.
3. Build locally. Confirm the draft page is not built, not linked, not in the sitemap and has no hreflang.
4. Send the draft to the native reviewer with this checklist.
5. After sign-off, change the record to `status: 'reviewed'`.
6. Rebuild. Confirm the page is built, the language switcher appears, hreflang is bidirectional and `x-default` still points to English.
7. Add the reviewed URL to the sitemap.
8. Recheck the page with Lighthouse before adding the next locale.

## Sitemap gate before the first reviewed locale

The current `public/sitemap.xml` is a manual English-only sitemap with 62 URLs. `robots.txt` points to `sitemap.xml`. There is no `@astrojs/sitemap` and no `sitemap-index.xml`.

Before the first localized page is published, choose one route and record the decision:

- Recommended: add `@astrojs/sitemap` with the eight i18n locales, delete `public/sitemap.xml`, update `robots.txt` to `sitemap-index.xml`, and tell the owner to delete the old live `sitemap.xml`.
- Alternative: keep the manual sitemap and add the localized URLs with `xhtml:link` alternates. This is more work and easier to get wrong.

Do not add localized URLs to the manual sitemap before the pages pass review.

## Font loading

- English uses Plus Jakarta Sans from the global stylesheet.
- `src/i18n/fonts.ts` emits one standalone CSS asset per script.
- `Layout.astro` links only the stylesheet for the current locale.
- Do not import all six Noto stylesheets into the global stylesheet. Do not preload a script font on an English page.

## Reviewer sign-off

| Locale | Reviewer profile | Named reviewer | Native language confirmed | Pages reviewed | Date | Notes |
|---|---|---|---|---|---|---|
| bn | Native Bengali speaker, reads Bengali script, familiar with West Bengal IT and business terms | To be supplied by owner | | | | |
| hi | Native Hindi speaker, reads Devanagari, familiar with North India IT and business terms | To be supplied by owner | | | | |
| ta | Native Tamil speaker, reads Tamil script, familiar with Tamil Nadu IT and business terms | To be supplied by owner | | | | |
| te | Native Telugu speaker, reads Telugu script, familiar with Telugu-speaking IT and business terms | To be supplied by owner | | | | |
| mr | Native Marathi speaker, reads Devanagari, familiar with Maharashtra IT and business terms | To be supplied by owner | | | | |
| gu | Native Gujarati speaker, reads Gujarati script, familiar with Gujarat IT and business terms | To be supplied by owner | | | | |
| kn | Native Kannada speaker, reads Kannada script, familiar with Karnataka IT and business terms | To be supplied by owner | | | | |

Until a row has a real named reviewer, the pages reviewed and a date, that locale stays `draft` and out of the index. Do not put a placeholder name or a machine translation in the named reviewer column.
