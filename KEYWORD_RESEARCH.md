# Keyword research run for itmaity.info

Current state: the `.info` rows in `SEO_KEYWORD_MAP.csv` have the keywords and page mapping, but `volume_monthly` and `keyword_difficulty` are blank. The `.com` national rows are already filled from OpenSEO and must not be changed.

No OpenSEO CLI, package or credential is present in this repository, so the volumes cannot be filled from this session. This file is the run sheet for the owner.

## Budget

- Cap: 200 OpenSEO credits for the `.info` project.
- Planned first pass: 75 queries, 25 primary and 50 secondary.
- Leave the remaining credits for a second pass on the pages that show impressions in Search Console.

Confirm the credit cost per query in OpenSEO before running. If a query costs more than one credit, run the primary keywords first and stop before the cap.

## Batch 1: services

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/services/` | software company in raiganj | website development raiganj, mobile app development raiganj |
| `/services/software-development/` | software company in raiganj | custom software development raiganj, software development raiganj |
| `/services/web-development/` | website development raiganj | web development raiganj, website design raiganj |
| `/services/mobile-apps/` | mobile app development raiganj | android app development raiganj, app developer raiganj |
| `/services/erp-crm/` | erp software raiganj | crm software raiganj, billing erp raiganj |
| `/services/ai-automation/` | ai automation raiganj | ai booking raiganj, workflow automation raiganj |
| `/services/cloud-devops/` | cloud devops raiganj | hosting raiganj, server setup raiganj |
| `/services/cybersecurity/` | cyber security raiganj | website security raiganj, ssl raiganj |
| `/services/network-automation/` | network automation raiganj | server setup raiganj, network monitoring raiganj |

## Batch 2: products

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/products/` | billing software raiganj | pathology lab software north bengal, clinic software raiganj |
| `/products/billing-software/` | billing software in raiganj | gst billing software raiganj, pos software raiganj |
| `/products/pathology-lab-software/` | pathology lab software in north bengal | lab software raiganj, diagnostic software north bengal |
| `/products/clinic-management-software/` | clinic management software in raiganj | clinic software raiganj, dental software raiganj |
| `/products/hospital-management-software/` | hospital management software in north bengal | hospital software raiganj, nursing home software |
| `/products/ai-appointment-booking-software/` | ai appointment booking software raiganj | ai receptionist clinic, whatsapp appointment booking |

## Batch 3: locations

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/locations/siliguri/` | cctv installation siliguri | computer shop siliguri, it support siliguri |
| `/locations/malda/` | clinic website malda | clinic software malda, it services malda |
| `/locations/balurghat/` | cctv installation balurghat | computer shop balurghat, it support balurghat |

## Batch 4: blog

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| `/blog/` | cctv and it guides raiganj | cctv cost raiganj, billing software guide |
| `/blog/cctv-installation-cost-raiganj/` | cctv installation cost raiganj | cctv price raiganj, cctv quote raiganj |
| `/blog/how-many-cctv-cameras-shop-office/` | how many cctv cameras for shop | cctv camera count office, cctv coverage plan |
| `/blog/lan-cabling-wifi-small-office-north-bengal/` | lan cabling small office north bengal | office wifi setup north bengal, structured cabling office |
| `/blog/computer-shop-or-online-order/` | computer shop or online order | laptop buying checklist india, computer warranty check |
| `/blog/amc-cctv-office-networks/` | amc for cctv and office network | cctv amc checklist, network amc scope |
| `/blog/billing-software-raiganj-shop/` | billing software for shop raiganj | gst billing software checklist, pos software checklist |

## How to record the results

Update only the matching `.info` rows in `SEO_KEYWORD_MAP.csv`:

- `volume_monthly`: the monthly volume OpenSEO returns.
- `keyword_difficulty`: the difficulty OpenSEO returns.
- `source`: `OpenSEO ITMAITY.info <date>`.
- `status`: keep `built`.
- `date`: the run date.

Do not overwrite the `.com` rows. Do not copy a national `.com` volume onto a `.info` local row.

## Guardrails

- `.com` keeps the national commercial primaries. `.info` stays local or field-qualified.
- If a query is clearly national, leave it to `.com` and record the decision in this file.
- Do not create a new page for a keyword. The page already exists. This run only fills the demand data.
- Do not add a price, a claim or a new section because a keyword has volume.
- After the run, pick the three pages with the best demand-to-difficulty ratio and improve those first. Do not rewrite all 62 pages at once.
