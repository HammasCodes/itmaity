# Google indexing batches

Batch 1 was attempted on 2026-12-07, before the ModSecurity fix. If the live test showed the `recaptcha.cloud` redirect, those requests did not go through. Re-run the 10 batch 1 URLs now that the WAF returns 200.

The rest are saved here for later. Do not request all 62 in one day. Search Console has a daily quota of roughly 10, and the sitemap already covers discovery.

Before starting the next batch, confirm the `recaptcha.cloud` 307 is gone. If URL Inspection still redirects, fix the ModSecurity block first (see `HOST_FIXES.md`).

## Batch 1: redo now (attempted before the WAF fix)

- [x] https://itmaity.info/
- [x] https://itmaity.info/contact/
- [x] https://itmaity.info/cctv-installation-raiganj/
- [x] https://itmaity.info/network-installation-raiganj/
- [x] https://itmaity.info/computer-hardware-raiganj/
- [x] https://itmaity.info/it-support-amc-raiganj/
- [x] https://itmaity.info/services/software-development/
- [x] https://itmaity.info/services/web-development/
- [x] https://itmaity.info/products/billing-software/
- [x] https://itmaity.info/products/pathology-lab-software/

## Batch 2

- [ ] https://itmaity.info/products/clinic-management-software/
- [ ] https://itmaity.info/case-studies/the-health-care/
- [ ] https://itmaity.info/field-projects/
- [ ] https://itmaity.info/about/
- [ ] https://itmaity.info/services/
- [ ] https://itmaity.info/products/
- [ ] https://itmaity.info/case-studies/
- [ ] https://itmaity.info/blog/
- [ ] https://itmaity.info/privacy/
- [ ] https://itmaity.info/services/mobile-apps/

## Batch 3

- [ ] https://itmaity.info/services/erp-crm/
- [ ] https://itmaity.info/services/ai-automation/
- [ ] https://itmaity.info/services/cloud-devops/
- [ ] https://itmaity.info/services/cybersecurity/
- [ ] https://itmaity.info/services/network-automation/
- [ ] https://itmaity.info/products/hospital-management-software/
- [ ] https://itmaity.info/products/ai-appointment-booking-software/
- [ ] https://itmaity.info/blog/cctv-installation-cost-raiganj/
- [ ] https://itmaity.info/blog/how-many-cctv-cameras-shop-office/
- [ ] https://itmaity.info/blog/lan-cabling-wifi-small-office-north-bengal/

## Batch 4

- [ ] https://itmaity.info/blog/computer-shop-or-online-order/
- [ ] https://itmaity.info/blog/amc-cctv-office-networks/
- [ ] https://itmaity.info/blog/billing-software-raiganj-shop/
- [ ] https://itmaity.info/locations/siliguri/
- [ ] https://itmaity.info/locations/malda/
- [ ] https://itmaity.info/locations/balurghat/
- [ ] https://itmaity.info/sectors/healthcare/
- [ ] https://itmaity.info/sectors/business-systems/
- [ ] https://itmaity.info/sectors/retail/
- [ ] https://itmaity.info/sectors/services/

## Batch 5

- [ ] https://itmaity.info/case-studies/bcd-medicare/
- [ ] https://itmaity.info/case-studies/dr-rajdeep-baby-care/
- [ ] https://itmaity.info/case-studies/dr-abhishek-bhaumik/
- [ ] https://itmaity.info/case-studies/trucare-diagnostic/
- [ ] https://itmaity.info/case-studies/itmaity-lab/
- [ ] https://itmaity.info/case-studies/itmaity-lifeline/
- [ ] https://itmaity.info/case-studies/hracfi-billing/
- [ ] https://itmaity.info/case-studies/hracfi-portal/
- [ ] https://itmaity.info/case-studies/hracfi-task/
- [ ] https://itmaity.info/case-studies/itmaity-hr/

## Batch 6

- [ ] https://itmaity.info/case-studies/itmaity-calling/
- [ ] https://itmaity.info/case-studies/gca-skill/
- [ ] https://itmaity.info/case-studies/thinkidea/
- [ ] https://itmaity.info/case-studies/shriti-jewellers/
- [ ] https://itmaity.info/case-studies/phonesathi/
- [ ] https://itmaity.info/case-studies/abol-tabol/
- [ ] https://itmaity.info/case-studies/aarti-steel/
- [ ] https://itmaity.info/case-studies/roshan-interior/
- [ ] https://itmaity.info/case-studies/deys-cleaners/
- [ ] https://itmaity.info/case-studies/itmaity-game-hub/

## Batch 7

- [ ] https://itmaity.info/case-studies/dailyfreshnow/
- [ ] https://itmaity.info/case-studies/bahala-lottery/

## Batch 8: new commercial pages (2026-12-07)

- [ ] https://itmaity.info/services/digital-marketing/
- [ ] https://itmaity.info/blog/software-development-company-raiganj-guide/
- [ ] https://itmaity.info/blog/website-development-cost-raiganj/
- [ ] https://itmaity.info/blog/digital-marketing-cost-raiganj/

## Batch 9: India pages (2026-12-07)

- [ ] https://itmaity.info/services/mobile-apps-india/
- [ ] https://itmaity.info/services/seo-services-india/
- [ ] https://itmaity.info/services/hire-developers-india/
- [ ] https://itmaity.info/services/erp-software-india/
- [ ] https://itmaity.info/services/crm-software-india/
- [ ] https://itmaity.info/services/ai-development-india/
- [ ] https://itmaity.info/services/wordpress-development-india/
- [ ] https://itmaity.info/services/shopify-development-india/
- [ ] https://itmaity.info/blog/software-development-cost-india-guide/
- [ ] https://itmaity.info/blog/mobile-app-cost-india/
- [ ] https://itmaity.info/blog/digital-marketing-cost-india-guide/
- [ ] https://itmaity.info/blog/website-development-cost-india-guide/

## Batch 10: new guides (2026-12-08)

- [ ] https://itmaity.info/blog/ai-automation-cost-india/
- [ ] https://itmaity.info/blog/custom-vs-readymade-software-india/

## After each batch

- Wait for the live test to finish before clicking Request indexing.
- If the live test fails with a redirect, stop and fix the WAF.
- Do not resubmit the sitemap.
- Record the batch date in `SEO_TRACKER.md`.
