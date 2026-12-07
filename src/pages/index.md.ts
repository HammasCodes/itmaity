import type { APIRoute } from 'astro';

export const prerender = true;

const body = `# ITMAITY

> ITMAITY installs and supports CCTV, LAN, Wi-Fi, computer hardware and on-site IT support from Raiganj, West Bengal, with field deployments across India. The same team builds websites, software and the ITMAITY software products through itmaity.com.

Base URL: https://itmaity.info/

## Services

- [CCTV installation in Raiganj](https://itmaity.info/cctv-installation-raiganj.md): camera planning, recording, mobile viewing and maintenance.
- [LAN, Wi-Fi and structured cabling in Raiganj](https://itmaity.info/network-installation-raiganj.md): office networks, switches, routers, access points and testing.
- [Computer hardware in Raiganj](https://itmaity.info/computer-hardware-raiganj.md): desktops, laptops, printers, scanners and networking hardware.
- [On-site IT support and AMC in Raiganj](https://itmaity.info/it-support-amc-raiganj.md): preventive maintenance and support.
- [Software development in Raiganj](https://itmaity.info/services/software-development.md): custom business applications.
- [Website development in Raiganj](https://itmaity.info/services/web-development.md): business, clinic and catalogue websites.

## Products

- [Billing software](https://itmaity.info/products/billing-software.md)
- [Pathology lab software](https://itmaity.info/products/pathology-lab-software.md)
- [Clinic management software](https://itmaity.info/products/clinic-management-software.md)
- [Hospital management software](https://itmaity.info/products/hospital-management-software.md)
- [AI appointment booking](https://itmaity.info/products/ai-appointment-booking-software.md)

## Case studies

- [The Health Care](https://itmaity.info/case-studies/the-health-care.md)
- [TruCare Diagnostic Lab](https://itmaity.info/case-studies/trucare-diagnostic.md)
- [PhoneSathi](https://itmaity.info/case-studies/phonesathi.md)
- [Shriti Jewellers](https://itmaity.info/case-studies/shriti-jewellers.md)

## Guides

- [CCTV installation cost in Raiganj](https://itmaity.info/blog/cctv-installation-cost-raiganj.md)
- [How many CCTV cameras a shop or office needs](https://itmaity.info/blog/how-many-cctv-cameras-shop-office.md)
- [LAN and Wi-Fi for a small office in North Bengal](https://itmaity.info/blog/lan-cabling-wifi-small-office-north-bengal.md)
- [AMC for CCTV and office networks](https://itmaity.info/blog/amc-cctv-office-networks.md)
- [Billing software for a Raiganj shop](https://itmaity.info/blog/billing-software-raiganj-shop.md)

## Company

- [About ITMAITY](https://itmaity.info/about/)
- [Contact ITMAITY](https://itmaity.info/contact/)
- [ITMAITY.com](https://itmaity.com/)
`;

export const GET: APIRoute = () =>
  new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
