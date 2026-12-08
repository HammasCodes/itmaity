# Content approvals and proof tracker

Purpose: record what a client or location has approved for publication before a quote, result, photo or new claim is added to itmaity.info.

Rules:

- An empty cell means **not approved**. Do not publish it.
- A public live site lets us describe what the site shows. It does not let us claim a result, a rating, a client quote or a private screenshot.
- Client claims on PhoneSathi, Deys Cleaners and Roshan Interior stay attributed to the client. They are not ITMAITY results.
- Never publish TaskFlow or Calling CRM demo credentials, patient data, customer financial data, private screenshots or internal client records.
- No invented dates, prices, job counts, response times, rankings, traffic, revenue, awards or founding dates.
- Record the approval in writing. A WhatsApp or email confirmation is enough if the owner keeps a copy.

## How to record an approval

Add the date and the evidence reference, then change the matching row. For example:

```text
Project: The Health Care
Approved by: <client name and role>
Evidence: email dated 2026-12-10, kept in the client folder
Quote approved: yes, exact wording below
Result approved: no
New photo approved: yes, two photos, credit line "The Health Care"
```

## Location proof

| Location | Current public basis | Job details approved | Photos approved | Contact and date | Notes |
|---|---|---|---|---|---|
| Siliguri | Published field list includes a site in Siliguri, Darjeeling district | No | No | | The page says it was part of a multi-location rollout and does not publish the client name |
| Malda | Dr. Rajdeep Baby Care clinic website case study | No | No | | The page does not claim a CCTV or network deployment in Malda |
| Balurghat | Published field list includes a site in Balurghat, South Dinajpur | No | No | | The page says it was part of a multi-location rollout and does not publish the client name |

What to send for a location page:

- The job date and the site type, for example a shop, office, clinic or institution.
- The scope actually delivered: cameras, cabling, network, hardware or support.
- Two to five photos with permission, preferably before and after.
- The client name only if the client agrees to be named.
- A service-area or travel arrangement that the owner can honour.

## Case study approvals

`Own project` means an ITMAITY product or internal system. It still needs the owner's approval before a new result or quote is added.

| Project | Current public basis | Written name approval | Quote approved | Result approved | New photo approved | Notes |
|---|---|---|---|---|---|---|
| BCD Medicare | Live clinic site, title-level public detail | Pending | No | No | No | Clinic site only |
| Dr. Rajdeep Baby Care | Live clinic site, title-level public detail | Pending | No | No | No | Malda clinic site |
| Dr. Abhishek Bhaumik | Live specialist site, title-level public detail | Pending | No | No | No | No medical outcomes |
| The Health Care | Rich live diagnostic site | Pending | No | No | No | Client's Google rating is not an ITMAITY result |
| TruCare Diagnostic Lab | Live lab app, title-level public detail | Pending | No | No | No | No patient data or test volumes |
| ITMAITY Lab System | Own product and live installation | Own project | No | No | No | Product detail lives on itmaity.com |
| ITMAITY Lifeline | Own live portal | Own project | No | No | No | No user counts or response times |
| HRACFI Billing | Live billing app, login-protected | Pending | No | No | No | No financial data |
| HRACFI Main Portal | Live institutional site, title-level | Pending | No | No | No | No membership or case counts |
| HRACFI Task Manager | Login-protected app with demo accounts | Pending | No | No | No | Never publish demo credentials |
| ITMAITY HRMS | Own system, rich public description | Own project | No | No | No | No employee, salary or attendance data |
| ITMAITY Calling CRM | Login-protected software | Own project | No | No | No | Never publish demo credentials |
| GCA Skill Academy | Live institute site, title-level | Pending | No | No | No | No student or placement counts |
| ThinkIdea | Rich live portfolio site | Pending | No | No | No | No booking counts or awards |
| Shriti Jewellers | Rich live store site | Pending | No | No | No | Store rates and offers are the store's terms |
| PhoneSathi | Rich live repair site and app landing | Pending | No | No | No | Arrival, warranty and ratings are client claims |
| Abol Tabol Shop | Public URL redirects to a lander | Pending | No | No | No | Do not claim live cart or checkout |
| Aarti Steel Furniture | Live catalogue site, title-level | Pending | No | No | No | No production or delivery claims |
| Roshan Interior | Rich live interior site | Pending | No | No | No | 10+ years and site photos are the studio's claims |
| Deys Cleaners | Rich live cleaning site | Pending | No | No | No | Google rating and prices are the store's public terms |
| ITMAITY Game Hub | Own browser game portal | Own project | No | No | No | Describe as browser games, not gambling |
| DailyFreshNow | Google Play listing | Pending | No | No | No | 10+ downloads is a store fact, not an ITMAITY result |
| Bahala Lottery | Google Play listing | Pending | No | No | No | 100+ downloads is a store fact, not an ITMAITY result |

## Third-party ratings and listings

A rating collected on another platform belongs to that platform. It can be shown on the site only with attribution and a link, and only after the owner confirms the listing is theirs.

Current state: the owner states the company has no directory listing. No third-party rating can be used.

| Platform | What it shows | Owner confirmed | Can show on site | Notes |
|---|---|---|---|---|
| Justdial | A page appears as `It Maity Raiganj` with 5.0 from 29 reviews and 19 photos | No, owner says no listing exists | No | Unclaimed and not confirmed as ITMAITY's. Do not use the rating, the review count or the photos. See `LOCAL_SEO.md` section 7. |

## What to collect from the owner or client

- The exact approved client name and spelling.
- A quote in the client's own words, with the client's role and the approval date.
- A result only if the client can show the before and after, for example a recorded monthly figure or a dated screenshot. The case study must say what the client measured.
- Photo permission, including the credit line the client wants.
- Any topic that must not be mentioned, for example a client's internal system, staff names or patient data.

## Where approvals are used

- `src/data/caseStudies.ts`: `built`, `notes`, `summary` and `intro` text.
- `src/data/locations.ts`: `proof` text and location claims.
- `src/pages/sectors/[slug].astro`: sector proof and service links.
- `public/og-image.png` and `src/assets/work/*.webp`: shared images, not client-specific new photos.

Do not add an approval to the public page until this file has the date, the approval reference and the exact wording.
