# ITMAITY — Full Website Content Audit (www.itmaity.com)

> Scraped live from `https://itmaity.com/` on 2026-10-15 using Claude in Chrome.
> Purpose: source-of-truth content reference for rebuilding the site.
> Platform detected: WordPress + Astra theme + Elementor/page-builder sections + WooCommerce (broken) + FluentForm + QuizPress + ThinkRank SEO + AmazonAutoLinks plugin.

---

## 0. IMPORTANT — Site Health Notes (read before rebuilding)

The live site is **in an unfinished / partially broken state**. Anyone rebuilding it should know this going in:

- **Empty nav pages (menu link exists, page body is blank — no content block was ever added):**
  `/domain/`, `/hosting/`, `/security/`, `/email/`, `/more/`, `/marketing/`, `/privacy-policy/`, `/terms/`
  Also 11 of the 12 `/career/*` job pages are empty — only `/career/sales/` has real content.
- **Broken shortcodes left un-rendered in page content** (plugin not active/configured):
  - `/contact/` → `[fluentform id="7"]` instead of the actual contact form.
  - `/hardware/` → `[amazon_auto_links id="4021"]`, `id="3990"`, `id="4025"` instead of product grids.
  - `/career/sales/` → `[quizpress_quiz quiz_id="7438"]` instead of the assessment quiz.
- **Placeholder "Lorem Ipsum"-style filler text is still live** on `/services/` (the "Vokalia and Consonantia... Bookmarks grove" passage, repeated 3×).
- **WooCommerce shop is effectively dead**: the sitemap lists 82 `/products/*` pages and 21 `/product-category/*` pages, but every one tested returned "This page doesn't seem to exist" or silently redirected to an empty nav page. Do not treat sitemap product URLs as real inventory.
- **FAQ content bug**: on `/faqs/`, the answer shown for **Q7** ("How do I request a quote...") is a copy-paste duplicate of the **Q6** answer (location info), not an actual answer about quotes/booking.
- **Sitemap bloat**: `sitemap.xml` has 956 URLs total; 874 of them are single-segment slugs that are almost entirely syndicated third-party tech-news blog posts (Microsoft/Dell/Azure/Copilot reposts), not original ITMAITY statements. These are **not included** in this document — see §9 for how to handle them if needed.
- Social links found in footer markup (not all necessarily active/maintained):
  Facebook `facebook.com/itmaity` · YouTube `youtube.com/@ITMAITY` · Instagram `instagram.com/itmaity` · LinkedIn `linkedin.com/in/itmaity1` · X/Twitter `x.com/MaityIt2000`
- WhatsApp CTA link used site-wide: `https://wa.me/918759027112?text=Hi%2C%20I'm%20interested%20in%20your%20services.`
- Logo asset in use: `https://itmaity.com/wp-content/uploads/2025/02/IT_Maity_5_1-120x33.png`

---

## 1. Global Navigation

**Primary menu:** Our Work · Domain · Hosting · Websites · Security · FAQs · Email · About Us · Contact Us · More ▾ · Account ▾

**"More" dropdown:** Graphic-Design · Digital-Marketing · FAQs · Logo-Design · Hardware · Marketing

**"Account" dropdown:** Login · Register

**Header CTA:** "Get Started" / "Start a Project" buttons throughout.

**Footer contact block:**
- Address: Opposite of GST Office, Chandar, Raiganj, Uttar Dinajpur, West Bengal - 733134
- Emails: support@itmaity.com · infoitmaity@gmail.com
- Phones: +91-9907-227112 · +91-8759-027112

**Footer "Useful Links":** Careers · Domain Registration · Website Builder · Website Security · Email Marketing · SEO · Professional Email · WordPress · About Us

**Footer "Legal Pages"** (links exist, pages themselves are empty — see §0): Terms of Services · Privacy Policy · Cookie Policy · Affiliate Disclosure · FAQs · RSS Feed

---

## 2. Home Page (`/`)

### Hero
> **SOFTWARE • DIGITAL • INNOVATION**
> **We Build Digital Products That Move Business Forward.**
> We design and develop high-performance websites, mobile applications, enterprise software, AI systems and scalable digital platforms.

CTAs: "Start a Project" / "Explore Work"

**Domain search widget:** "Find your perfect domain" — TLD options: `.com` `.in` `.online` `.tech` `.co` `.io` `.net`

### Stats strip ("DIGITAL ENGINE" / "ITMAITY LIVE")
- Performance 98.8%
- Uptime 99.99%
- Projects 120+
- Tech badges shown: React · Node · PHP · AI · Cloud
- Attribute tags: DELIVERY → FAST · SECURITY → ENTERPRISE

### Company numbers band
- **120+** Projects Delivered
- **50+** Happy Clients
- **8+** Years Experience
- **24/7** Technical Support

### "WHAT WE DO" — 8 Core Capabilities
Headline: *"Technology That Works For You."* — "From idea to production, we engineer scalable, secure and modern digital solutions."

| # | Capability | Description | Tags |
|---|---|---|---|
| 01 | Web Development | High-performance websites, portals and web applications. | React · Node · PHP |
| 02 | Mobile Apps | Android and iOS applications built for real-world scale. | React Native · Android |
| 03 | ERP & CRM | Custom business systems, dashboards and automation. | ERP · CRM · POS |
| 04 | AI Solutions | Intelligent automation, AI assistants and data systems. | AI · ML · Automation |
| 05 | Cloud & DevOps | Deployment, infrastructure, monitoring and scaling. | AWS · Docker · CI/CD |
| 06 | Cyber Security | Secure applications, infrastructure and data. | Security · SSL · Hardening |
| 07 | Server & Network | Server setup, networking, hosting and maintenance. | Linux · VPS · Networking |
| 08 | Automation | Workflow automation that saves time and reduces cost. | API · Bots · Workflows |

Section closes with a drag-to-explore interactive panel labeled "IT ITMAITY — DIGITAL ENGINEERING."

### "LET'S BUILD" CTA band
> **Have an idea? Let's make it real.**
> Tell us what you're building and we'll help you turn it into a scalable digital product.
> Button: "Start Your Project" · Label: "ASSOCIATED PARTNERS"

### "OUR WORK" (portfolio preview on homepage)
Section intro: *"Live digital platforms, enterprise billing systems, and mobile applications engineered to scale businesses."*

Sub-category labels shown: **Websites & Portals** / **Apps & Gaming**

Full project list appears here (duplicated in full on `/our-work/`, see §3).

### Services carousel (repeats the full service catalogue — same items as `/services/`, see §7)
Website Development · Apps Development · Custom Software · Digital Marketing · Graphics Design · Video Editing · Hardware Solutions · LAN, Server & CCTV · PC & Laptop Solutions · IT Consulting · Brand Identity · BPO Services
— footnote: *"Tap any service to explore details"*

### Web Hosting plans (homepage pricing block)
| Plan | Price | Notes |
|---|---|---|
| Personal | ₹449.00 /month | "Share your passion online." |
| **Business** (Most Popular) | ₹739.00 /month | "Create an online presence for your business." |
| Business Plus | ₹1,119.00 /month | "Attract more customers." |

All three tiers list identical feature bullets: Responsive mobile design · Website hosting · Rapid Page-Load performance · Create a blog · Security (SSL) · PayPal Buy Now / Donate button · Search Engine Optimization (SEO) · Social Media Integration — each with a "CHOOSE PLAN" button.

### "SERVICES & PRICING" — tabbed pricing table
Intro: *"Professional services. Clear pricing. Choose a service to explore the available package, pricing range and what's included."* + "QUICK QUOTE — Need a custom solution? Talk to us"

Tabs: **Website · Mobile App · Digital Marketing · Graphics Design · Video Editing · Combo Packages**

**Website tab**
| Service | Term | Price |
|---|---|---|
| Starter Business Website — responsive design, contact form, basic SEO | One-time | ₹6,999 – ₹9,999 |
| Standard Professional Website — pro pages, responsive UI, forms, basic SEO + integrations | One-time | ₹14,999 – ₹24,999 |
| E-Commerce Website — product catalogue, cart, checkout, payment integration, admin | One-time | ₹29,999 – ₹79,999 |

**Mobile App tab**
| Service | Term | Price |
|---|---|---|
| Business Android App — UI, API integration, auth, deployment support | Project | ₹39,999 – ₹69,999 |
| Custom App (Enterprise) — custom workflows, APIs, admin system, integrations | Project | ₹1,20,000+ |

**Digital Marketing tab**
| Service | Term | Price |
|---|---|---|
| Google Business Optimization — profile setup, optimization, local presence | One-time | ₹3,999 – ₹6,999 |
| Local SEO / Google Ranking — on-page work, keywords, ranking | Monthly | ₹7,999 – ₹14,999 |
| Social Media Management — content planning, publishing support | Monthly | ₹8,999 – ₹19,999 |
| Facebook / Instagram Ads — campaign setup/management (ad spend separate) | Setup + Ad Budget | ₹4,999 – ₹9,999 |

**Graphics Design tab**
| Service | Term | Price |
|---|---|---|
| Per Creative Design — social posts, banners, creatives, revisions | Per Creative | ₹499 – ₹1,499 |
| Monthly Graphics Package — ongoing design support | Monthly | ₹5,999 – ₹12,999 |

**Video Editing tab**
| Service | Term | Price |
|---|---|---|
| Reels / Shorts (Per Video) — cuts, captions, transitions, export | Per Video | ₹1,499 – ₹3,999 |
| Monthly Video Package — recurring editing support | Monthly | ₹9,999 – ₹29,999 |

**Combo Packages tab**
| Service | Term | Price |
|---|---|---|
| Startup Combo — website + startup-ready digital setup + creatives | Package | ₹19,999 |
| Business Growth Combo — website + growth support + selected marketing services | Package | ₹29,999 – ₹49,999 |

Every tab repeats the same 3 trust bullets: **Transparent pricing** (no hidden package changes) · **Flexible scope** (packages can be customized) · **Direct support** (discuss requirements directly).

Disclaimer under the table: *"Prices are indicative ranges and may vary according to project scope, integrations, content, revisions and technical requirements. Corporate and enterprise pricing is available on request."*

### "CAPABILITIES" — Tech Stack
> Our Tech Stack — "We use modern and reliable technologies to build scalable, high-performance software solutions."

React · React Native · Node.js · Laravel · PHP · MySQL · MongoDB · AWS · FastAPI · Python · .NET · JavaScript · TailwindCSS

### "SUPPORT & DETAILS" — FAQ (homepage preview, 4 of the 10 shown)
1. How long does it take to build a project?
2. Do you work with small businesses and startups?
3. What technologies do you use?
4. Do you provide post-launch support? → *"Absolutely. We offer maintenance, updates, and scaling support even after launch to ensure long-term success."*

CTA: *"Do you have a question? Can't find what you're looking for? Chat with our engineering team directly."* → "Chat on WhatsApp"

### "TRUSTED PARTNERSHIPS" — Our Respected Clients
GCA Skill · Shriti Jewellers · Tata 1mg · Apollo Health · Urban Company · DDS · Maa Durga Photography · SS Studio · Antara Travels · RCTV Broadband · ABH · IT Maity

### "IT INFRASTRUCTURE & GEAR" — Our Hardware Products
| Category | Description |
|---|---|
| Workstations — Desktop Setup | High-speed business desktops, multi-screen displays & all-in-one workstations |
| Laptops | Performance ultrabooks & heavy computing laptops configured for productivity |
| Portable — Smart Tablets | Compact enterprise tablets for sales reps, billing, on-site fieldwork |
| Networking — LAN & Routers | High-throughput dual-band routers, switches, structured enterprise cabling |
| Imaging — Scanners & Printers | Heavy-duty flatbed scanners, receipt units, multi-function laser printers |
| Surveillance — CCTV Security | 24/7 AI-monitored HD dome cameras, night-vision lenses & NVR storage |

Each has a "Get Quote" CTA.

### Tech Blog teaser (3 most recent posts shown)
1. **"Microsoft to expand Azure Maia system to multi-gigawatt deployments"** — Oct 13, 2026
2. **"Why Expensive GPUs Sit Idle"** — Oct 10, 2026 (sourced: Dell Technologies Blog)
3. **"When Architecture Fights Gravity, Operations Pay the Tax."** — Oct 10, 2026 (Artificial Intelligence / Dell Technologies Blog)

Link: "View All Blogs →" (`/blog/`) — see §9 for note on the scale of this blog.

---

## 3. Our Work (`/our-work/`)

Intro: *"Live digital platforms, enterprise billing systems, and mobile applications engineered to scale businesses."*

### Websites & Portals
| Project | Category | Description |
|---|---|---|
| BCD Medicare | Healthcare | Comprehensive medical diagnostics and patient healthcare portal |
| Dr. Rajdeep Baby Care | Pediatrics | Specialized pediatric consultation and newborn healthcare services |
| Dr. Abhishek Bhaumik | Medical Specialist | Specialist doctor portfolio, consultation booking, clinical profile |
| The Health Care | Healthcare | Healthcare portal delivering trusted wellness and clinical solutions |
| TruCare Diagnostic Lab | Web App / Clinical Portal | Digital pathology system, report management, lab test tracking |
| ITMaity Lab System | Web App / Diagnostic System | Laboratory management infrastructure and test processing console |
| ITMaity Lifeline | Portal / Emergency & Care | Critical care assistance and medical lifeline connectivity platform |
| HRACFI Billing Software | Software / Billing & ERP | Enterprise cloud billing, invoice generator, GST accounting solution |
| HRACFI Main Portal | Website / Corporate | Official enterprise foundation portal and institutional directory |
| HRACFI Task Manager | Web App / Productivity | Internal team workflow, task assignment, delivery tracker |
| ITMaity HR Portal | Web App / HRMS | Employee management, attendance monitoring, payroll system |
| ITMaity Calling System | Software / Telephony & CRM | Lead outreach, cloud calling management, customer support log |
| GCA Skill Academy | Website / EdTech | Professional skill development courses, certificates, learning portal |
| ThinkIdea | Website / Creative Agency | Creative digital marketing, branding strategies, tech innovation |
| Shriti Jewellers | Website / Luxury Retail | Premium gold, diamond, and bridal jewelry catalog showcase |
| PhoneSathi | Website / Electronics Store | Mobile phones, accessories, gadget repairs, consumer tech shopping |
| Abol Tabol Shop | Website / Online Store | Modern curated lifestyle goods, multi-category online shopping |
| Aarti Steel Furniture | Website / Manufacturing | Durable commercial steel furniture, storage racks, office setups |
| Roshan Interior | Website / Architecture & Decor | Turnkey residential/commercial interior styling, modular spaces |
| Deys Cleaners | Website / Facility Services | Professional laundry, dry cleaning, hygiene management platform |

### Apps & Gaming
| Project | Category | Description |
|---|---|---|
| ITMaity Game Hub | Gaming / Browser Games | Interactive browser games, player leaderboards, real-time mechanics |
| DailyFreshNow App | App / Grocery Delivery | Hyperlocal fresh grocery and daily essential delivery application |
| Bahala Lottery Results | App / Lottery App | Real-time lottery draw updates, ticket checking, live notifications |

### CCTV & Networking Projects (Pan-India)
Intro: *"ITMAITY has successfully completed a wide range of networking projects across Pan India — including Wi-Fi installations, router setups, CCTV networking, and structured cabling solutions for residential, commercial, and institutional clients."*

Notable client: **Swiggy Instamart Office Setup**

Locations serviced:
- Tiljala, Kolkata, West Bengal
- North Anandpuri, Patna, Bihar
- Danapur, Patna, Bihar
- South 24 Parganas, West Bengal
- Jawahar Nagar, Mango, Jamshedpur, Jharkhand
- Ambagan, Sakchi, Jamshedpur, Jharkhand
- Siliguri, Darjeeling, West Bengal
- Balurghat, South Dinajpur, West Bengal
- Dehradun, Uttarakhand
- Bathinda, Punjab
- Gorakhpur, Uttar Pradesh
- Jabalpur, Madhya Pradesh

(Section includes "Images / Videos" tabs — galleries not extracted as this is a text content audit.)

---

## 4. About Us (`/about-us/`)

Header: **ABOUT US ITMAITY**
> ITMAITY delivers complete IT solutions to businesses across India. Our expert team works across web development, mobile apps, digital marketing, software, and hardware. We're committed to innovation, service, and your success.
>
> *"More than a service provider — We are your digital growth partner"*

### Who We Are
**"LEADERS IN BUILDING TRANSFORMATIVE EXPERIENCES"**
> We are leaders in building transformative digital experiences that empower businesses to grow, innovate, and succeed in a competitive market.
>
> Our team combines cutting-edge technology with creative thinking to deliver scalable IT solutions tailored to modern needs. From website development to AI automation, we focus on creating seamless, user-centric experiences that drive real results. We believe in turning ideas into impactful digital products that enhance brand value and customer engagement. With a strong commitment to help businesses stay ahead in the digital era.

Stats: **100%** Client Commitment · **24/7** End-to-End IT Support · **Pan-India** Trusted Service Presence

### Our Mission
> To provide innovative, reliable, and affordable IT solutions — including networking, digital services, hardware support, and tech education — empowering individuals, businesses, and institutions across India to thrive in a digital-first world.

### Our Vision
> To be recognized as India's most trusted and comprehensive IT service provider, delivering end-to-end solutions that transform technology infrastructure, enhance digital presence, and nurture future-ready talent in every corner of the country.

### "IT SERVICES INDIA" — High-Performance Digital Architecture
Sub-head: *"Online Ongoing Stream — Transforming Infrastructure & Code"*
> Whether it's modern cloud frameworks, agile software engineering, or reliable network setup, our continuous development cycle delivers resilience and growth to your enterprise.

### Our Services (About page list)
- Web & App Development — "Professional web & app development services."
- Software Development — "End-to-end software development services."
- Graphic Design — "Creative and eye-catching graphic design solutions."
- Video Editing — "Professional video editing for Social Media."
- Digital Marketing — "Increase online visibility with our SEO services."
- Computer Hardware — "Reliable and affordable computer [hardware]..."

Skills/tech proficiency bars referenced: IT, Node, Next Technology, Power BI (shown as 0% in DOM — likely animated counters that load via JS and weren't captured at final value).

### Our Team
| Name | Role |
|---|---|
| Manish Maity | Operation Head |
| Anay Jana | H.R |
| Tupen Shil | Senior Developer |
| Jeet Roy | Digital Marketing Executive |
| Ranu Bera | Junior Developer |

### Contact block (repeated on this page)
> "We would love to speak with you. Feel free to reach out using the below details."
Address / emails / phones as in §1, plus a contact form (First Name, Last Name, Email, Subject, Your Message, Submit Form).

---

## 5. FAQs (`/faqs/`)

Header: **FAQs** — "Everything you need to know about ITMAITY." / "Common questions — YOUR QUESTIONS ANSWERED"

**Q1: What services does ITMAITY offer?**
A: We provide IT services including network setup, computer hardware installation, website development, and tech support for businesses and individuals — for more, 'Contact Us' or check out 'Our Work'.

**Q2: Do you offer on-site computer support?**
A: Yes, we offer both on-site and remote IT support depending on your location and issue type. We serve clients across West Bengal and other states.

**Q3: Can ITMAITY set up a complete office network?**
A: Absolutely. We specialize in LAN/WAN installation, router and switch configuration, structured cabling, and secure firewall setups.

**Q4: Do you also build websites?**
A: Yes, we design and develop professional websites using WordPress and Elementor. Our services include SEO optimization and mobile responsiveness.

**Q5: Can ITMAITY assist in building a website for my business?**
A: Yes, we provide website builder tools and WordPress solutions to help you create a professional and responsive website tailored to your business requirements.

**Q6: Where is ITMAITY located?**
A: We are based in West Bengal and serve clients across Kolkata, Durgapur, Siliguri, and surrounding areas. We also offer remote services throughout India.

**Q7: How do I request a quote or book your service?**
A: *(Content bug on live site — see §0. The answer currently displayed is an exact duplicate of the Q6 answer about location, not actual quote/booking info. Needs a real answer written for the rebuild.)*

**Q8: Do you sell computer hardware too?**
A: Yes, we provide high-quality computer parts and accessories. Check our Hardware Page for more details.

**Q9: How can ITMAITY help secure my website?**
A: Our security services include website security measures, SSL certificates, managed SSL services, and website backup solutions to protect your site from threats and ensure data integrity.

**Q10: Where can I find more information or assistance regarding ITMAITY's services?**
A: For more details, you can visit our FAQs page, read our blog, learn about our company in the 'About Us' page, or reach out via our 'Contact Us' page.

---

## 6. Contact Us (`/contact/`)

Header: **IT Services in India — Talk to the Expert Team at ITMAITY**
Sub-head: **Contact ITMAITY Today for Trusted, Result-Driven Solutions**

> Looking for reliable IT services in India? You've come to the right place. Contact ITMAITY, we offer responsive customer support and personalized assistance for all your tech needs. Whether you're interested in software development, website design, digital marketing, or hardware support, our team is ready to help.
>
> Have a question or need a custom solution? Contact our IT experts today — we're just a call or message away.
>
> "You can leave your message!"

Form: broken — currently renders literal shortcode text `[fluentform id="7"]` instead of the form (see §0). The intended fields, based on the matching form on `/about-us/`, are: First Name, Last Name, Email, Subject, Your Message.

Secondary CTAs: "WhatsApp" / "Email" buttons.

---

## 7. Services (`/services/`)

(No page intro text — leads straight into service blurbs.)

- **Web Development** — "We build fast, secure, and mobile-friendly websites and apps tailored for your business needs. Whether it's a portfolio, blog, or eCommerce platform, we deliver high-performance solutions that scale."
- **Custom Software** — "We provide custom software solutions to automate workflows, improve productivity, and optimize business operations. From small tools to full enterprise systems, we do it all."
- **Graphic Design** — "We create eye-catching graphic designs that speak for your brand. From logos and brochures to social media creatives, our designs grab attention and build recognition."
- **Video Editing** — "Professional video editing for YouTube, Instagram, and business promotions. We enhance your footage with clean transitions, sound, effects, and storytelling."
- **Digital Marketing** — "Drive more traffic and leads through smart digital marketing. Our services include SEO, Google Ads, content marketing, and complete online strategies tailored to your [business]."

⚠️ The page then displays **unremoved Lorem-Ipsum-style placeholder copy**, repeated three times:
> *"From the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarks grove right at the coast of the Semantics."*
This needs to be replaced with real copy in the rebuild — it is not representative content.

---

## 8. Other Live Content Pages

### Website Templates (`/website-templates/`)
Header: "Discover the best designs" — filterable gallery ("All" + "Load More").

| Template | Description |
|---|---|
| GYM | Modern gym template — workout schedules, trainer profiles, membership plans, fitness blog integration |
| E-COMMERCE | Product listings, shopping cart, secure checkout, user accounts, responsive design |
| PORTFOLIO | Project showcase, resume section, contact form, responsive design for creatives/professionals |
| TRAVEL | Destination guides, booking system, itinerary planner, user reviews, responsive design |
| PERSONAL | Bio, blog, portfolio, contact form, responsive design |
| IT SERVICE | Services, portfolio, client testimonials, blog, responsive design for tech businesses |

(Gallery has a "Load More" button — only the first batch was captured; more templates likely exist behind it.)

### Graphic Design (`/graphic-design/`)
> Looking for top-notch graphic design services in India? At ITMAITY, we offer creative, results-driven design solutions to elevate your brand and drive engagement.

Section headers present but body copy didn't render in static extraction: "Why Choose ITMAITY for Graphic Design in India?" and "Our Design Process" (likely accordion/tab content loaded on interaction — worth a manual follow-up click-through during rebuild).

### Logo Design (`/logo-design/`)
Header: **ITMAITY LOGO**
> "Designing Logos that Speak Your Brand"
> "A simple and effective template to display your logo design work." *(this looks like unedited placeholder/template copy, not final content)*

### Hardware (`/hardware/`)
Title: "Computer Hardware & IT Support in INDIA | Reliable Tech Services"
> From laptops to networking, ITMAITY provides reliable computer hardware and IT support services in INDIA. Get fast and affordable solutions.

Trust bullets: Professional-grade equipment tested by experts · Best-price guarantee on all products · Specialized tools for every industry
CTA: "Shop Professional Equipment"

**Hardware Categories:** Desktop · Laptop · Tablet · LAN / Router · Scanner / Impose *(typo on live site — likely meant "Scanner / Printer")* · CCTV Services

Each category (Desktop, Laptops, Tablets, LAN & Accessories, …) is meant to show an Amazon affiliate product grid but currently renders the broken shortcode `[amazon_auto_links id="..."]` — see §0.

### Digital Marketing (`/digital-marketing/`)
Title: "Digital Marketing in INDIA | SEO & Social Media Experts"
> Boost your online presence with ITMAITY – the top digital marketing agency in INDIA. SEO, social media, and lead generation experts.

**Email Marketing plans:**
| Plan | Price | Includes |
|---|---|---|
| Email Marketing Beginner | ₹839.00/month | Up to 500 contacts, 5,000 emails/mo, single signup form, basic image storage, unsubscribe handling, works with Facebook/Etsy & more |
| Email Marketing Pro | ₹1,239.00/month | Up to 5,000 contacts, 50,000 emails/mo, unlimited signup forms & image storage, automated welcome email, converts blog posts to email, hot leads list |

Closing boilerplate:
> ITMAITY is a leading tech company specializing in cutting-edge digital marketing solutions to help businesses grow and succeed online. We provide SEO, social media marketing, PPC, content marketing, and web development services tailored to drive traffic, increase engagement, and boost conversions. Our team of experts uses data-driven strategies and the latest technology to deliver measurable results. At ITMAITY, we are committed to innovation, excellence, and customer success, ensuring that your brand stands out in the digital landscape. Partner with us to take your business to the next level!
> *(trailing fragment, likely a copy error: "far from the countries.")*

### Career — Sales Rep (`/career/sales/`)
Title (tab): "Sales Rep Assessment"
Note: "Register/Login — Before you begin the application process!" then a broken quiz shortcode `[quizpress_quiz quiz_id="7438"]` (see §0), with instruction: *"Please complete the assessment above before filling out the application for the position, it is mandatory."*

**What We Are Looking For — Sales Rep Position Key Components:**
- Handling rejection calmly.
- Translating vague interest into clear next steps.
- Representing ITMAITY professionally under pressure.

**Required Skills**
- Cold calling experience (or provable equivalent)
- Can handle objections without arguing
- Can explain a service without overpromising
- Comfortable logging every interaction
- Can follow a sales script without sounding robotic

**Required Traits**
- Emotional Control
- Persistence without Desperation
- Confidence without Arrogance
- Comfortable being recorded/reviewed

**Disqualifiers** (quoted as red-flag candidate statements)
- "I Hate Reading from Scripts"
- "I Just Go Off Vibes"
- Avoids follow-ups
- Inflates results with no proof

(11 other `/career/*` slugs exist in the nav/sitemap — Security, AI, App, Frontend, Backend, Film, Graphics, Marketing, Secretary, Sales-App, Telemarketer — all currently blank pages.)

---

## 9. Blog (`/blog/`) — scope note

The sitemap lists **874 single-segment URLs**, the overwhelming majority of which are syndicated tech-news posts (Microsoft Azure/Copilot, Dell Technologies, AI industry news, etc.) published under "TECH BLOG" / "Business" categories — not original ITMAITY statements or case studies. Categories found: `/category/tech-blog/`, `/category/business/`.

These were **intentionally excluded** from this content audit because they are reposted industry content, not agency-authored material, and at 800+ posts they'd dominate the document without adding anything specific to ITMAITY's own voice. If the rebuild needs the blog carried over, treat it as a bulk content-migration task (export via WordPress XML / REST API) rather than manual scraping — that's a far more reliable method than re-fetching 874 individual pages.

---

## 10. Content NOT included in this audit

- WooCommerce products/categories — confirmed broken/stale on the live site (§0), nothing usable to migrate.
- The 874 syndicated blog posts (§9).
- Image/video assets themselves (file paths noted only where relevant, e.g. logo).
- `/login/` and `/register/` account pages (standard WooCommerce/WP account flows, no unique copy).
- Quiz content behind `/quiz/sales-rep-assessment/` (same broken QuizPress shortcode as `/career/sales/`).

---

## 11. Quick reference — Pages confirmed EMPTY (placeholder nav links with no content)

`/domain/` · `/hosting/` · `/security/` · `/email/` · `/more/` · `/marketing/` · `/privacy-policy/` · `/terms/` · `/career/security/` · `/career/ai/` · `/career/app/` · `/career/frontend/` · `/career/backend/` · `/career/film/` · `/career/graphics/` · `/career/marketing/` · `/career/secretary-2/` · `/career/sales-app/` · `/career/telemarketer/`

These exist in the nav/sitemap and should be planned for in the rebuild's IA, but have **no current content to migrate** — they'll need to be written from scratch (likely pulling from the homepage's "Web Hosting plans" and "Services & Pricing" blocks for Domain/Hosting/Security/Email, since that's where their real content currently lives instead).
