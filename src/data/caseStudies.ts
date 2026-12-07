export type CaseStudySector = {
  slug: string;
  name: string;
  shortName: string;
  intro: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  sector: string;
  type: string;
  url: string;
  status: string;
  summary: string;
  intro: string[];
  answer?: string;
  built: string[];
  notes: string[];
  storeUrl?: string;
  imageSlug?: string | null;
};

export const sectors: CaseStudySector[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare and diagnostics',
    shortName: 'Healthcare',
    intro:
      'Websites and systems for clinics, diagnostic centres and laboratories. The work covers the patient-facing site, the lab or clinic workflow, and the handover that lets the team run it without us.',
  },
  {
    slug: 'business-systems',
    name: 'Business systems and operations',
    shortName: 'Business systems',
    intro:
      'Internal tools for billing, HR, tasks, calling and institutional work. These projects are built around a working day: attendance, invoices, leads, tasks and the records a team needs at the end of it.',
  },
  {
    slug: 'retail',
    name: 'Retail and commerce',
    shortName: 'Retail',
    intro:
      'Storefronts and catalogue sites for jewellers, mobile repair, furniture, grocery and online shops. The focus is the product story, the enquiry or booking path, and a site the owner can keep current.',
  },
  {
    slug: 'services',
    name: 'Creative and service businesses',
    shortName: 'Services',
    intro:
      'Portfolio-led websites for studios, interior designers, cleaners and training institutes. Each project has to show the work clearly and turn interest into a call, a booking or a site visit.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bcd-medicare',
    name: 'BCD Medicare',
    sector: 'healthcare',
    type: 'Clinic website',
    url: 'https://bcdmedicare.com/',
    status: 'Live website',
    summary:
      'A clinic website for BCD Medicare in Behala, with OPD appointments, lab tests and home collection presented in one place.',
    intro: [
      'BCD Medicare is a healthcare clinic in Behala, Kolkata. The live site introduces the clinic and gives patients a clear route to OPD appointments, laboratory tests and home collection.',
      'The project is a public-facing clinic site, not a booking system we can describe beyond what the live pages show. The page is kept factual so patients see what the clinic offers before they call.',
    ],
    built: [
      'Clinic homepage with the BCD Medicare identity and location',
      'OPD appointment information',
      'Laboratory test information',
      'Home collection information',
      'Contact and enquiry path',
    ],
    notes: [
      'The live site is the source for the public description. Features that are not visible on the live pages are not claimed here.',
      'A clinic site has to work for a patient on a phone, often in a hurry. The important parts are the service list, the location and a direct way to call.',
    ],
  },
  {
    slug: 'dr-rajdeep-baby-care',
    name: 'Dr. Rajdeep Baby Care',
    sector: 'healthcare',
    type: 'Clinic website',
    url: 'https://drrajdeepbabycare.com/',
    status: 'Live website',
    summary:
      'A pediatric clinic website for Dr. Rajdeep Baby Care in Malda, built around the child specialist practice.',
    intro: [
      'Dr. Rajdeep Baby Care is a child specialist practice in Malda. The site gives the practice a public home: who the doctor is, what the clinic handles, and how a parent can get in touch.',
      'The page describes the live site as a clinic profile. It does not claim online booking or patient-portal features that are not visible.',
    ],
    built: [
      'Pediatric clinic homepage',
      'Doctor and practice introduction',
      'Malda location and contact information',
      'Service overview for parents',
    ],
    notes: [
      'The live site is the public source. No appointment counts, patient numbers or medical outcomes are claimed.',
      'For a single-doctor practice, the site has to answer the parent question first: is this the right clinic for my child, and how do I reach it?',
    ],
  },
  {
    slug: 'dr-abhishek-bhaumik',
    name: 'Dr. Abhishek Bhaumik',
    sector: 'healthcare',
    type: 'Specialist website',
    url: 'https://drabhishekbhaumik.com/',
    status: 'Live website',
    summary:
      'A specialist profile site for Dr. Abhishek Bhaumik, an advanced laparoscopic surgeon in Kolkata.',
    intro: [
      'Dr. Abhishek Bhaumik is an advanced laparoscopic surgeon in Kolkata. The site presents the surgeon, the specialty and the consultation route in a format a patient can read before making contact.',
      'This is a specialist profile, not a hospital system. The public page describes the practice and the surgical focus at the level the live site makes visible.',
    ],
    built: [
      'Specialist profile and introduction',
      'Laparoscopic surgery focus',
      'Kolkata practice information',
      'Consultation contact path',
    ],
    notes: [
      'No patient outcomes, success rates or reviews are claimed. Medical claims must come from the doctor, not from the website build.',
      'The design priority is trust: a clear name, a clear specialty and a direct way to ask a question.',
    ],
  },
  {
    slug: 'the-health-care',
    name: 'The Health Care',
    sector: 'healthcare',
    type: 'Diagnostic centre website',
    url: 'https://thehealthcare.in/',
    status: 'Live website',
    summary:
      'A diagnostic centre and polyclinic website for Kaliyaganj and Raiganj, with tests, packages, home collection, reports and doctor booking.',
    intro: [
      'The Health Care is a polyclinic and diagnostic centre in Kaliyaganj and Raiganj. The live site brings the laboratory, the polyclinic and the patient journey into one place.',
      'A patient can read about the centre, browse tests and health packages, ask for home collection, find doctor and report information, and use the contact paths on the page. The site also carries a health blog and patient feedback.',
    ],
    answer:
      'The Health Care is a polyclinic and diagnostic centre in Kaliyaganj and Raiganj. The live site brings the laboratory, the polyclinic and the patient journey into one place. A patient can read about the centre, browse tests and health packages, ask for home collection, find doctor and report information, and use the contact paths on the page. The site also carries a health blog and patient feedback. The project is a public-facing diagnostic centre website, not a booking system we can describe beyond what the live pages show. The site states that it is open 24 hours and lists a helpline; those are the centre facts, not claims created by ITMAITY. A Google review summary appears on the site, and this case study does not repeat the rating as an ITMAITY result. The public pages are the source.',
    built: [
      'Diagnostic centre homepage with the Kaliyaganj and Raiganj presence',
      'Test and health-package browsing',
      'Home sample collection enquiry',
      'Doctor booking and appointment information',
      'Online report information',
      'Health blog and patient feedback sections',
    ],
    notes: [
      'The live site states that it is open 24 hours and lists a helpline. Those are the centre facts, not claims created by ITMAITY.',
      'The site shows a Google review summary. This case study does not repeat the rating as an ITMAITY result.',
    ],
  },
  {
    slug: 'trucare-diagnostic',
    name: 'TruCare Diagnostic Lab',
    sector: 'healthcare',
    type: 'Pathology lab system',
    url: 'https://lab.trucarediagnostic.in/',
    status: 'Live web app',
    summary:
      'A pathology laboratory system used by TruCare Diagnostic, covering registration, worklists, reports, billing and referrals.',
    intro: [
      'TruCare Diagnostic is a pathology laboratory. The ITMAITY Pathology Lab Software runs the lab workflow from patient registration and billing through sample worklists, result entry and signed reports.',
      'The same patient record follows the sample from the front desk to the bench and the report room, so the lab does not track the same test in two registers.',
    ],
    built: [
      'Patient registration and visit history',
      'Billing, estimates, dues and part payments',
      'Sample worklists with pending, in progress and ready states',
      'Result entry against reference ranges',
      'Pathologist review and sign-off',
      'Report printing and sharing',
      'Home collection and doctor referral ledger',
    ],
    notes: [
      'This is a live installation of the ITMAITY lab product, not a marketing mockup.',
      'The page does not publish patient data, sample counts or turnaround claims.',
    ],
  },
  {
    slug: 'itmaity-lab',
    name: 'ITMAITY Lab System',
    sector: 'healthcare',
    type: 'Diagnostic platform',
    url: 'https://lab.itmaity.in/',
    status: 'Live web app',
    summary:
      'ITMAITY’s own pathology and diagnostic platform, used as a live installation and as the product behind the lab projects.',
    intro: [
      'The ITMAITY Lab System is the diagnostic platform behind the lab work. It covers the desk, the bench and the report room in one application: registration, billing, worklists, results, sign-off and reports.',
      'A separate live installation at lab.itmaity.in shows the same system in use. It is a working product, not a concept page.',
    ],
    built: [
      'Patient and visit records',
      'Lab worklist and sample stages',
      'Reference ranges and result entry',
      'Pathologist sign-off and report delivery',
      'Billing and dues',
      'Home collection and referral records',
    ],
    notes: [
      'The product page on itmaity.com carries the full feature and demo detail. This page records the project and the live installation.',
      'No patient data, test volumes or commercial results are published.',
    ],
  },
  {
    slug: 'itmaity-lifeline',
    name: 'ITMAITY Lifeline',
    sector: 'healthcare',
    type: 'Care connectivity portal',
    url: 'https://lifeline.itmaity.in/',
    status: 'Live portal',
    summary:
      'A critical care assistance and medical lifeline connectivity portal from ITMAITY.',
    intro: [
      'ITMAITY Lifeline is a portal for critical care assistance and medical lifeline connectivity. It is one of the projects where the software is built to connect a request with the people who can act on it.',
      'The public page is the live portal. Its internal workflows and user data are not described here.',
    ],
    built: [
      'Critical care assistance portal',
      'Medical lifeline connectivity',
      'Web-based access',
    ],
    notes: [
      'This is a live portal, not a public marketing site. No user counts, response times or medical outcomes are claimed.',
      'Any further detail requires the owner or client to confirm what can be published.',
    ],
  },
  {
    slug: 'hracfi-billing',
    name: 'HRACFI Billing Software',
    sector: 'business-systems',
    type: 'Billing and ERP software',
    url: 'https://hracfi.com/billing/',
    status: 'Live web app',
    summary:
      'A cloud billing, invoice and GST accounting system built for HRACFI.',
    intro: [
      'HRACFI Billing is a cloud billing and accounting application. It handles invoices, billing records and the GST-facing parts of the accounting workflow for the organisation.',
      'The project is an internal business system, not a public storefront. The live URL opens the ERP sign-in and application.',
    ],
    built: [
      'Invoice creation and billing records',
      'GST accounting workflow',
      'Cloud-based access',
      'Administration for the organisation',
    ],
    notes: [
      'The application is login-protected. No customer invoices, financial data or business volumes are published.',
      'The page describes the system at the level the live application and ITMAITY’s project description make public.',
    ],
  },
  {
    slug: 'hracfi-portal',
    name: 'HRACFI Main Portal',
    sector: 'business-systems',
    type: 'Institutional portal',
    url: 'https://hracfi.com/',
    status: 'Live website',
    summary:
      'The official HRACFI institutional portal and directory, presenting the foundation and its public information.',
    intro: [
      'HRACFI is the Human Rights and Anti Corruption Foundation of India. Its main portal presents the organisation and its institutional information.',
      'The site is the public face of the foundation, with the directory and organisational pages that a visitor needs to understand the institution and reach it.',
    ],
    built: [
      'Institutional homepage',
      'Organisation information',
      'Directory structure',
      'Contact path',
    ],
    notes: [
      'The live site is the public source. No membership numbers, case counts or impact figures are claimed here.',
      'The billing and task applications are separate HRACFI projects in this portfolio.',
    ],
  },
  {
    slug: 'hracfi-task',
    name: 'HRACFI Task Manager',
    sector: 'business-systems',
    type: 'Team workflow app',
    url: 'https://task.hracfi.com/',
    status: 'Login-protected web app',
    summary:
      'An internal task assignment and delivery tracker for the HRACFI team.',
    intro: [
      'HRACFI Task Manager is an internal workspace for assigning work, tracking progress and keeping delivery visible to the team.',
      'The application is login-protected. The public page is a sign-in screen; the project description comes from ITMAITY’s own portfolio.',
    ],
    built: [
      'Task assignment',
      'Progress and delivery tracking',
      'Internal team workflow',
      'Secure sign-in',
    ],
    notes: [
      'The live login page exposes demo accounts. Those credentials are deliberately not repeated here.',
      'No task counts, client data or internal deadlines are published.',
    ],
  },
  {
    slug: 'itmaity-hr',
    name: 'ITMAITY HRMS',
    sector: 'business-systems',
    type: 'HR management system',
    url: 'https://hr.itmaity.in/',
    status: 'Live web and Windows app',
    summary:
      'ITMAITY’s HR management system for attendance, tasks, leave, clients, payouts and the daily working report.',
    intro: [
      'ITMAITY HRMS runs the working day for the ITMAITY team. Attendance and breaks, tasks with deadlines and progress, leave, clients and budgets, payouts and invoices, and field visits all sit behind one sign-in.',
      'A Windows app keeps a small floating timer on the desktop. Deadline emails go out three, two and one day before a task is due, and management receives a daily report at 8:00 PM IST.',
    ],
    built: [
      'Check-in, check-out and break tracking',
      'Tasks with deadlines, progress and timers',
      'Leave requests and approvals',
      'Clients, budgets, payouts and invoices',
      'Field visits, shifts and calendar',
      'Departments and escalation charts',
      'Recruitment and performance reviews',
      'Windows timer app and daily report',
    ],
    notes: [
      'This is ITMAITY’s internal system, not a product for sale. The live page states that there are no plans, trials or demos.',
      'No employee data, salaries or attendance records are published.',
    ],
  },
  {
    slug: 'itmaity-calling',
    name: 'ITMAITY Calling CRM',
    sector: 'business-systems',
    type: 'Calling and lead CRM',
    url: 'https://calling.itmaity.in/',
    status: 'Login-protected software',
    summary:
      'A lead outreach, cloud calling and customer support log for telecalling teams.',
    intro: [
      'ITMAITY Calling CRM is a lead management and telecalling platform. It keeps outreach, calling activity and the customer support log in one system.',
      'The application is login-protected. The public page is the sign-in screen; the workflow description comes from ITMAITY’s portfolio.',
    ],
    built: [
      'Lead management',
      'Telecalling workflow',
      'Customer support log',
      'Secure sign-in',
    ],
    notes: [
      'The login page exposes demo accounts. Those credentials are deliberately not repeated here.',
      'No call volumes, customer lists or conversion data are published.',
    ],
  },
  {
    slug: 'gca-skill',
    name: 'GCA Skill Academy',
    sector: 'services',
    type: 'Education website',
    url: 'https://gcaskill.com/',
    status: 'Live website',
    summary:
      'A computer training institute website for Ghosh Computer Academy in Raiganj and Uttar Dinajpur.',
    intro: [
      'GCA Skill Academy is a computer training institute in Raiganj, Uttar Dinajpur. The site presents the academy, its courses and the learning path for students.',
      'The live site is the public source. Course details, certificates and enrolment steps are described at the level the site makes visible.',
    ],
    built: [
      'Institute homepage and identity',
      'Course and skill-development information',
      'Raiganj and Uttar Dinajpur presence',
      'Enquiry and contact path',
    ],
    notes: [
      'No student counts, placement rates or certificate claims are invented.',
      'Training content has to stay current; the page is built so the academy can update its course information without a redesign.',
    ],
  },
  {
    slug: 'thinkidea',
    name: 'ThinkIdea',
    sector: 'services',
    type: 'Photography and film website',
    url: 'https://thinkidea.in/',
    status: 'Live website',
    summary:
      'A wedding photography and film studio site for ThinkIdea in Raiganj and across West Bengal.',
    intro: [
      'ThinkIdea is an independent creative studio in Raiganj working in wedding photography, films and visual storytelling. The site leads with the work: portfolio frames, films, services and the booking path.',
      'The design is built around the images. A visitor can see the style, the service categories and the contact route without hunting through a menu.',
    ],
    built: [
      'Portfolio-led homepage',
      'Wedding, portrait and commercial service sections',
      'Film and reel showcase',
      'Social feed areas',
      'Enquiry and booking path',
    ],
    notes: [
      'The live site is the source for the public work and service categories.',
      'No booking volumes, client counts or awards are claimed.',
    ],
  },
  {
    slug: 'shriti-jewellers',
    name: 'Shriti Jewellers',
    sector: 'retail',
    type: 'Jewellery store website',
    url: 'https://shritijewellers.com/',
    status: 'Live website',
    summary:
      'A jewellery showroom site for Shriti Jewellers in Itahar, with collections, a 3D showcase, WhatsApp enquiry and store information.',
    intro: [
      'Shriti Jewellers is a jewellery store on Thana Road, Itahar. The site presents the collections, the store and the enquiry routes for bridal and everyday jewellery.',
      'The product presentation carries the brand: bridal, diamond and daily-wear sections, a rotating collection display, store hours and a WhatsApp path for a design or price question.',
    ],
    built: [
      'Jewellery showroom homepage',
      'Bridal, diamond and daily-wear collections',
      '3D collection showcase',
      'WhatsApp design and price enquiry',
      'Store address, hours and directions',
      'Bridal appointment information',
    ],
    notes: [
      'The live site shows gold rates and making-charge offers. Those are the store’s live commercial terms, not ITMAITY claims.',
      'No sales, customer counts or review ratings are presented as ITMAITY results.',
    ],
  },
  {
    slug: 'phonesathi',
    name: 'PhoneSathi',
    sector: 'retail',
    type: 'Mobile repair website and app landing',
    url: 'https://phonesathi.shop/',
    status: 'Live website',
    summary:
      'A doorstep mobile repair brand site for Raiganj, with service pages, a booking path and an app landing.',
    intro: [
      'PhoneSathi is a doorstep mobile repair service in Raiganj. The site explains the service, the repair categories and how a customer books a technician.',
      'The page supports the app: screen, battery, charging, water damage and speaker repair information, a booking path and the Google Play link.',
    ],
    built: [
      'Doorstep repair homepage',
      'Repair service sections',
      'Booking and WhatsApp path',
      'App landing and Play Store link',
      'Service-area information',
      'FAQ for customers',
    ],
    notes: [
      'The live site makes claims about arrival times, warranty, repair counts and ratings. Those are the client’s claims, not ITMAITY results, and are not repeated as outcomes here.',
      'The page focuses on what was built: the public site and the booking path.',
    ],
  },
  {
    slug: 'abol-tabol',
    name: 'Abol Tabol Shop',
    sector: 'retail',
    type: 'Online store project',
    url: 'http://aboltabol.shop/',
    status: 'Live URL redirects to a landing page',
    summary:
      'An online store project for Abol Tabol Shop, listed in the ITMAITY portfolio.',
    intro: [
      'Abol Tabol Shop is an online store project in the ITMAITY portfolio. The public URL currently redirects to a landing page rather than a browsable catalogue.',
      'The page therefore describes the project at the portfolio level and does not claim live cart, checkout or product features that a visitor cannot see.',
    ],
    built: [
      'Online store project',
      'Public landing URL',
      'Retail category presence',
    ],
    notes: [
      'The current URL redirects to /lander. If the store is restored, this page should be updated with the live catalogue and checkout details.',
      'No product counts, orders or sales are claimed.',
    ],
  },
  {
    slug: 'aarti-steel',
    name: 'Aarti Steel Furniture',
    sector: 'retail',
    type: 'Manufacturing catalogue website',
    url: 'https://aartisteelfurniture.com/',
    status: 'Live website',
    summary:
      'A steel furniture catalogue site for custom wardrobes, steel almirahs and beds.',
    intro: [
      'Aarti Steel Furniture is a steel furniture manufacturer. The site presents custom wardrobes, steel almirahs, beds and the commercial furniture range.',
      'The page is built as a catalogue: product categories, the manufacturing story and an enquiry path for a specific requirement.',
    ],
    built: [
      'Furniture catalogue homepage',
      'Custom wardrobe and almirah sections',
      'Bed and commercial furniture information',
      'Enquiry and contact path',
    ],
    notes: [
      'The live site is the public source. No production volumes, prices or delivery guarantees are claimed.',
      'Furniture buyers need dimensions, materials and a way to ask about a custom size; the page structure supports those questions.',
    ],
  },
  {
    slug: 'roshan-interior',
    name: 'Roshan Interior',
    sector: 'services',
    type: 'Interior design website',
    url: 'https://roshaninterior.in/',
    status: 'Live website',
    summary:
      'A luxury interior design and build website for Roshan Interior in Raiganj and across West Bengal.',
    intro: [
      'Roshan Interior is an interior design and carpentry studio based in Sudarshanpur, Raiganj, working on residences, villas, commercial spaces and modular kitchens across West Bengal.',
      'The site is portfolio-led: room-by-room work, real project photographs, service categories and a consultation path. It also includes a simple budget estimator for a first conversation.',
    ],
    built: [
      'Interior design homepage',
      'Residential, commercial and villa sections',
      'Modular kitchen and wardrobe pages',
      'Project gallery with room categories',
      'Budget estimator',
      'Consultation and site-visit enquiry',
    ],
    notes: [
      'The live site states 10+ years of experience and real site photography. Those are the studio’s claims, not ITMAITY results.',
      'The page describes the public site and the work it presents.',
    ],
  },
  {
    slug: 'deys-cleaners',
    name: 'Deys Cleaners',
    sector: 'services',
    type: 'Dry cleaning and laundry website',
    url: 'https://deyscleaners.com/',
    status: 'Live website',
    summary:
      'A dry cleaning, laundry and shoe-care website for Deys Cleaners in Raiganj, with services, gallery, booking and order tracking.',
    intro: [
      'Deys Cleaners is a dry cleaning, laundry and shoe-care business in Mohanbati, Raiganj. The site presents the services, the store, the work gallery and the booking routes.',
      'Customers can read about dry cleaning, steam ironing, sneaker care and laundry, see the store and request a pickup on WhatsApp or phone.',
    ],
    built: [
      'Cleaning services homepage',
      'Dry cleaning, steam iron, laundry and shoe-care sections',
      'Work gallery',
      'Doorstep pickup and WhatsApp booking',
      'Store location and hours',
      'Order tracking link',
    ],
    notes: [
      'The live site displays a Google review summary. That is the store’s public rating, not an ITMAITY result.',
      'Prices and offers on the live site are the store’s terms and are not repeated as ITMAITY claims.',
    ],
  },
  {
    slug: 'itmaity-game-hub',
    name: 'ITMAITY Game Hub',
    sector: 'services',
    type: 'Browser game portal',
    url: 'https://game.itmaity.in/',
    status: 'Live web app',
    summary:
      'A browser game hub with interactive games, player leaderboards and real-time mechanics.',
    intro: [
      'ITMAITY Game Hub is a browser-based game portal. The project explores interactive game mechanics, leaderboards and a lightweight web experience that runs without an install.',
      'The live entry point is a slots-style game engine. This page describes the portal as a browser game project and does not promote gambling.',
    ],
    built: [
      'Browser-based game portal',
      'Interactive game engine',
      'Player leaderboards',
      'Real-time game mechanics',
    ],
    notes: [
      'The live game engine uses a casino-style theme. This page does not present it as a gambling product or make any payout claims.',
      'No player counts or revenue figures are published.',
    ],
  },
  {
    slug: 'dailyfreshnow',
    name: 'DailyFreshNow',
    sector: 'retail',
    type: 'Android grocery app',
    url: 'https://play.google.com/store/apps/details?id=com.dailyfreshnow',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.dailyfreshnow',
    status: 'Android app',
    imageSlug: null,
    summary:
      'A hyperlocal fresh grocery and daily-essentials delivery app for Android.',
    intro: [
      'DailyFreshNow is a grocery delivery app for fresh produce and daily essentials. The Google Play listing describes a hyperlocal delivery service with multiple product categories.',
      'The app is the public product. The case study describes the app category and the store presence, not private order or customer data.',
    ],
    built: [
      'Android grocery delivery app',
      'Product catalogue and ordering flow',
      'Hyperlocal delivery proposition',
      'Google Play listing and privacy information',
    ],
    notes: [
      'The Play Store listing showed 10+ downloads and was updated on 4 December 2026. That is a store fact, not an ITMAITY growth claim.',
      'No order volumes, revenue or customer data are published.',
    ],
  },
  {
    slug: 'bahala-lottery',
    name: 'Bahala Lottery',
    sector: 'retail',
    type: 'Android lottery app',
    url: 'https://play.google.com/store/apps/details?id=com.bahala.lottery',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.bahala.lottery',
    status: 'Android app',
    imageSlug: null,
    summary:
      'A lottery booking and results app for Android, listed on Google Play.',
    intro: [
      'Bahala Lottery is an Android app for lottery booking and daily results. The Play Store listing describes a store where daily lotteries are listed and users can book or check results.',
      'The app is a regulated consumer product. The case study records the build and the store presence without making claims about winnings or users.',
    ],
    built: [
      'Android lottery booking app',
      'Daily lottery listing',
      'Results updates',
      'Google Play listing and privacy information',
    ],
    notes: [
      'The Play Store listing showed 100+ downloads and was updated on 3 April 2026. That is a store fact, not an ITMAITY growth claim.',
      'Lottery rules and legal requirements are the operator’s responsibility. This page does not promote participation.',
    ],
  },
];

export const caseStudyBySlug = Object.fromEntries(
  caseStudies.map((item) => [item.slug, item]),
) as Record<string, CaseStudy>;

export function sectorBySlug(slug: string): CaseStudySector | undefined {
  return sectors.find((sector) => sector.slug === slug);
}

export function caseStudiesInSector(slug: string): CaseStudy[] {
  return caseStudies.filter((item) => item.sector === slug);
}

export function relatedCaseStudies(current: CaseStudy, limit = 3): CaseStudy[] {
  const sameSector = caseStudies.filter(
    (item) => item.sector === current.sector && item.slug !== current.slug,
  );
  return sameSector.slice(0, limit);
}

export function caseStudyMetaDescription(study: CaseStudy): string {
  const base = study.summary.replace(/\s+/g, ' ').trim().replace(/\.$/, '');
  const suffix = ' See the live project, scope and public facts from ITMAITY, Raiganj, West Bengal.';
  const full = `${base}.${suffix}`;
  if (full.length <= 160) return full;
  return `${full.slice(0, 157).replace(/[,\s]+\S*$/, '')}...`;
}
