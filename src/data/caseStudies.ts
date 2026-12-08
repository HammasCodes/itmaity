export type CaseStudySector = {
  slug: string;
  name: string;
  shortName: string;
  intro: string;
  answer?: string;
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
    answer:
      'ITMAITY builds websites and software for clinics, diagnostic centres and laboratories. The work splits into two parts: the patient-facing site, which explains the practice and gives a clear route to contact, and the workflow system behind it, which covers registration, billing, sample worklists, results and reports. Live examples in this sector include BCD Medicare, Dr. Rajdeep Baby Care, Dr. Abhishek Bhaumik and The Health Care for clinic and diagnostic websites, and TruCare Diagnostic Lab for a working pathology system. The projects are delivered from Raiganj and supported after handover. No patient data, test volumes or medical outcomes are published in these case studies, because that information belongs to the client and not to us. If you are comparing systems for a clinic or lab, the useful first step is a demo with your own test catalogue and report format.',
  },
  {
    slug: 'business-systems',
    name: 'Business systems and operations',
    shortName: 'Business systems',
    intro:
      'Internal tools for billing, HR, tasks, calling and institutional work. These projects are built around a working day: attendance, invoices, leads, tasks and the records a team needs at the end of it.',
    answer:
      'ITMAITY builds internal business systems: billing and ERP, HR and attendance, task management, calling and lead CRM, and institutional portals. Each project starts from the working day rather than a module list, because the gaps usually sit between two departments, not inside one screen. We map the records the team keeps, define the shared record so a customer or invoice exists once, then build the part that carries the most daily work before connecting the next module. The work includes role-based access and an audit trail, because an internal system is only useful if the right person can change the record and the change can be checked later. Live examples in this sector include HRACFI Billing, HRACFI Portal, HRACFI Task Manager, ITMAITY HRMS and ITMAITY Calling CRM. No client financial data, employee records or demo credentials are published.',
  },
  {
    slug: 'retail',
    name: 'Retail and commerce',
    shortName: 'Retail',
    intro:
      'Storefronts and catalogue sites for jewellers, mobile repair, furniture, grocery and online shops. The focus is the product story, the enquiry or booking path, and a site the owner can keep current.',
    answer:
      'ITMAITY builds storefronts, catalogue sites and mobile apps for retail and commerce. The first decision is not the theme but the buying path: a high-consideration product such as jewellery or furniture often needs a catalogue and an enquiry, while a grocery or accessory shop needs a cart and a checkout. We build the catalogue structure, the product pages, the imagery and the order or enquiry route, then hand over so the owner can keep the list current. Where a store needs payments, shipping, tax and stock, that is a larger scope than a catalogue and we quote it separately. Live examples in this sector include Shriti Jewellers, PhoneSathi, Abol Tabol Shop, Aarti Steel Furniture, DailyFreshNow and Bahala Lottery. Store prices, ratings and download counts belong to the client or the app store and are not restated as ITMAITY results.',
  },
  {
    slug: 'services',
    name: 'Creative and service businesses',
    shortName: 'Services',
    intro:
      'Portfolio-led websites for studios, interior designers, cleaners and training institutes. Each project has to show the work clearly and turn interest into a call, a booking or a site visit.',
    answer:
      'ITMAITY builds portfolio-led websites for creative and service businesses: studios, interior designers, cleaning services, training institutes and agencies. These sites have one job, which is to show the work clearly and turn interest into a call, a booking or a site visit. We put the strongest work first, keep the contact path close, and build the page so large photographs do not make it slow on a phone. The content structure is agreed before the design, because a portfolio page fails when it is a gallery with no route to enquire. Live examples in this sector include GCA Skill Academy, ThinkIdea, Roshan Interior, Deys Cleaners and ITMAITY Game Hub. Awards, years of experience, course results and ratings shown on those sites belong to the businesses themselves and are not restated here as ITMAITY results.',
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
    answer:
      'BCD Medicare is a healthcare and medical diagnostics website built by ITMAITY for a centre in Behala, Kolkata. The site presents the centre, its diagnostics services and its patient-facing information in one place, so a visitor can understand what the centre does before contacting it. The build covers the page structure, the service information and the contact paths, and it is designed to read clearly on a phone, which is how most patients arrive. The work is a website project, not a clinical system, and no patient data is involved. It is listed in our healthcare portfolio alongside the clinic and specialist sites we have built. The website is live and can be visited directly. The same approach suits any diagnostic centre that needs a credible public site without publishing clinical claims.',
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
    answer:
      'Dr. Rajdeep Baby Care is a paediatric and newborn care website built by ITMAITY for a clinic in Malda, West Bengal. The site gives the practice a clear public presence: who the doctor is, what the clinic handles, and how a parent can get in touch. The build focuses on readable service information, a phone-first layout and a simple contact path, because parents usually look for a clinic on a phone. The work is a clinic website project. It is not a clinical record system and no patient information is published. The site is listed in our healthcare portfolio and in the Malda location page, which reflects the clinic connection rather than a field installation there. The website is live and can be visited directly. The clinic can update the practice details itself, so a change of timing or a new service does not need a developer.',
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
    answer:
      'Dr. Abhishek Bhaumik is a specialist medical website built by ITMAITY for a doctor in West Bengal. The site carries the professional profile, the clinical focus and the consultation information a patient looks for before booking, with a layout that reads cleanly on a phone. The work covers the page structure, the profile content and the contact path. It is a website project only: no medical outcomes, patient records or clinical claims are published, and the site does not describe treatment results. This discipline matters for a medical site, because a website should inform without promising an outcome. The project is part of our healthcare portfolio, sits alongside the clinic and diagnostic sites we have built, and is live for anyone to review. If you need a similar professional site, the same team builds it.',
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
    answer:
      'TruCare Diagnostic Lab is a live pathology laboratory system built by ITMAITY. It runs the lab workflow from patient registration and billing through sample worklists, result entry and report delivery, so the lab does not track the same test in two registers. The system is used in a working diagnostic lab, not a demo. Reports can follow the lab letterhead and be shared after authorisation. The project also shows how our pathology lab software behaves in real use, which is why it appears in both the case studies and the product pages. The work is a software project. No patient data, test volumes or turnaround figures are published here. If you run a lab and want to see how the workflow fits yours, ask for a demo with your own test catalogue.',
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
    answer:
      'ITMAITY Lab System is our own diagnostic platform, built and run by ITMAITY as a live product rather than a client project. It covers registration, billing, sample worklists, result entry, pathologist authorisation and report delivery, and it is the same workflow we describe on the pathology lab software page. Because we run it ourselves, we can show how the system behaves in daily use before a client commits to a custom build. No patient data or test volumes are published. The page explains what the platform does and how it connects to the case study for TruCare Diagnostic, where the workflow is used in a working lab. If you are comparing lab software, this is the honest starting point: see the system, then decide whether you need the product or a custom version.',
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
    answer:
      'ITMAITY Lifeline is our own care connectivity portal, built and run by ITMAITY. It is a live web portal rather than a client project, and it shows how we build a secure, role-based system where information has to reach the right person. No user counts, response times or personal data are published, because a portal of this kind holds information that belongs to the people who use it. The project is described here as part of our own product work, alongside the lab system and the HR and calling systems. If you need a similar portal, the same team builds it. The honest check is a demo of the workflow you actually need: who enters what, who approves it, and who can see it afterwards. Access control comes first in a portal like this, so the handover documents who can see what and how that is reviewed.',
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
    answer:
      'HRACFI Billing Software is a live billing and ERP system built by ITMAITY for an institutional client. It handles invoicing, records and the reporting the team needs at the end of the working day, and it sits behind a login rather than a public page. Because financial data is involved, the design puts role-based access and a clear audit trail first, and the case study deliberately publishes no figures, invoices or client financial data. The project shows how we approach billing work: map the existing registers, agree the shared record, build the workflow that carries the daily load, then add reports. If you want to see what a billing system looks like in practice, the ITMAITY Billing Software product page shows the same kind of workflow with a demo. The same discipline applies to any billing build: agree the invoice format and the reports with the people who close the day.',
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
    answer:
      'HRACFI Main Portal is a live institutional website built by ITMAITY for an organisation. It presents the organisation, its services and its public information in a clear structure, so a visitor can understand what the institution does and how to reach it. The work covers the page structure, the navigation, the content layout and the contact paths, with a layout that works on a phone. It is a website project, and no membership figures, case counts or internal records are published. The portal is part of our business systems portfolio, alongside the billing, task and HR systems we built for the same organisation. If you need a similar institutional site, the same team builds it, and the approach is the same: agree the content and the page jobs first, then design.',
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
    answer:
      'HRACFI Task Manager is a login-protected team workflow application built by ITMAITY for an institution. It handles tasks, assignment and the follow-up a team needs to close work, and it sits behind a login because it holds internal records. Demo accounts exist for showing the workflow, and they are never published here: sharing credentials for an internal system is a security mistake, not a shortcut. The project shows how we build internal tools around a working day rather than a generic to-do list. It is part of our business systems portfolio with the billing, portal and HR systems built for the same organisation. If you need an internal app, the useful demo is your own process: how a task arrives, who owns it, and what closes it. The same pattern suits any internal workflow app, and the first step is always naming who owns a task and what closes it.',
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
    answer:
      'ITMAITY HRMS is our own human resource management system, built and run by ITMAITY. It covers the records a team needs across a working month, such as employee details, attendance, leave and salary structure, with role-based access so each person sees only what their role allows. It is a live system rather than a mockup, and the page describes the modules without publishing employee names, salaries, attendance records or other private data. The project is part of our own product work and shows how we build internal systems that a team uses daily. If your organisation needs the same, the useful starting point is the monthly cycle: who records attendance, who approves leave, and who runs payroll. That is what we scope first. The monthly cycle is the part we scope first, because attendance, leave and salary have to agree before any report is trusted.',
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
    answer:
      'ITMAITY Calling CRM is our own calling and lead management system, built and run by ITMAITY. It handles a calling list, call outcomes, follow-ups and the reports a sales team checks each day. It sits behind a login because it holds customer records, and demo credentials are never published for that reason. The project shows how we build a CRM around real sales stages rather than a generic pipeline: a lead arrives, someone owns it, the next action is recorded, and the report shows what happened. It is part of our own product work, alongside the HR and lab systems, and it connects to the CRM development service page. If your team works from call lists, the useful demo is your own follow-up rules. The reporting is the part teams use most, because a calling list only helps if the follow-up is visible the next morning.',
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
    answer:
      'GCA Skill Academy is an education and skill development website built by ITMAITY for a training institute. The site presents the courses, the institute and the way to enquire or apply, with a structure that helps a prospective student find the right course without reading every page. The build covers the page structure, the course information, the navigation and the contact paths, with a phone-first layout. It is a website project. No student counts, placement figures or course results are published, because those claims belong to the institute and would need its verification. The project sits in our services portfolio alongside other institute and studio sites. If you run a training centre, the first step is the course list and what a student should do next, then the pages. The same structure works for any institute that needs a clear course list and a short path from interest to an enquiry.',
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
    answer:
      'ThinkIdea is a creative agency website built by ITMAITY. The site is portfolio-led: the work has to be seen before the services are read, so the layout puts the imagery and the project story first and keeps the contact path close. The build covers the page structure, the portfolio presentation and the enquiry route, and it is designed to hold large images without a slow page. The studio claims on the live site, such as awards, booking counts or campaign results, belong to the studio and are not repeated as ITMAITY results. The project sits in our services portfolio with other studio and agency sites. If you run a creative business, the useful starting point is the ten best pieces of work and the one action you want a visitor to take.',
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
    answer:
      'Shriti Jewellers is a jewellery showroom website built by ITMAITY. It is a catalogue site rather than a payment store: a visitor browses the collections, understands the range and then enquires or visits the showroom. The build covers the catalogue structure, the collection pages, the imagery and the enquiry path, with a layout that keeps large product photographs readable on a phone. Store rates, offers and guarantees belong to the jeweller and stay on the client side; the case study does not restate them as ITMAITY claims. The project sits in our retail portfolio alongside other catalogue and online store work. If you sell high-consideration products, the honest question is whether a customer needs to pay online or needs to see the range and then talk to you. That structure also keeps the site fast, because a catalogue with heavy photographs needs resizing and lazy loading to stay usable.',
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
    answer:
      'PhoneSathi is a mobile repair website and app landing page built by ITMAITY. The site explains the repair services, the doorstep option and the ways to get in touch, and it is designed so a customer with a broken phone can act in one step rather than reading a brochure. The build covers the service information, the landing page for the app, and the call and message paths. Arrival times, warranties and ratings shown on the live site are the business own claims and are not repeated here as ITMAITY results. The project sits in our retail portfolio with the other store and repair sites. If you run a service business, the useful design question is what a customer does in the first ten seconds on a phone. The app landing page sits alongside the service site, so a customer can choose to call now or install the app later.',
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
    answer:
      'Abol Tabol Shop is an online store project built by ITMAITY. It is a multi-category retail site, and the public URL currently resolves to a lander rather than a working catalogue, so this case study does not claim a live cart, checkout or stock system. What the project shows is the store build itself: the product structure, the category layout and the path from a product page to an order. It sits in our retail portfolio with the other catalogue and store projects. If you are planning an online store, the useful starting point is the catalogue and the payment decision rather than the theme. We are happy to describe what was built and what is currently live before you compare it with another store project. If you already have a store that has stalled, we would rather review what exists than rebuild it from zero, and we will say which route is cheaper.',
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
    answer:
      'Aarti Steel Furniture is a manufacturing catalogue website built by ITMAITY. The site presents the product range, the categories and the enquiry path for a commercial furniture manufacturer, so a buyer can understand what is made and ask for a quote. The build covers the catalogue structure, the category pages, the product information and the contact route. No production capacity, delivery times or client counts are published here, because those are the manufacturer operational claims. The project sits in our retail and manufacturing portfolio alongside the other catalogue sites. If you manufacture to order, the useful structure is the range, the specification and a clear way to ask for a price. A catalogue also needs a way to add a product without calling a developer, so the handover covers the add and edit flow.',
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
    answer:
      'Roshan Interior is an interior design website built by ITMAITY. The work is portfolio-led, because an interior project is judged on the finished space, so the layout gives the photographs room and keeps the enquiry path close. The build covers the portfolio structure, the service information and the contact route, with a layout that stays readable on a phone. Claims on the live site, such as years of experience and project photographs, belong to the studio rather than to ITMAITY. The project sits in our services portfolio with the other studio and creative sites. If you run a design practice, the first step is selecting the work that wins the right clients, then building the page around it. The same approach suits any design practice where a small portfolio has to carry more weight than a long service list.',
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
    answer:
      'Deys Cleaners is a dry cleaning and laundry website built by ITMAITY. The site explains the services, the pickup and delivery arrangement and the ways to book, and it is designed so a customer can act from a phone without reading a long page. The build covers the service pages, the booking path and the contact routes. Prices, ratings and service guarantees shown on the live site are the business own public terms and are not restated here as ITMAITY results. The project sits in our services portfolio with the other local service sites. If you run a service business with pickup or booking, the useful design question is how few steps a customer needs to book. The booking path is tested on a phone before launch, because a laundry customer is usually standing in a doorway, not sitting at a desk.',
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
    answer:
      'ITMAITY Game Hub is our own browser game portal, built and run by ITMAITY. It hosts small games that run in the browser without an install, and it exists as a live product rather than a client project. The page describes it as browser games: it is not a gambling or real-money product, and it should not be described as one. The build shows how we approach a lightweight, high-traffic site where the page has to load fast and work on a phone. It sits with our own product work, alongside the lab, HR and calling systems. If you need a similar portal, the useful question is what a visitor does in the first minute, because that decides the whole build. The portal also shows how we keep a lightweight site fast as the game list grows, which matters more than the frame rate.',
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
    answer:
      'DailyFreshNow is an Android grocery app built by ITMAITY and published on Google Play. The app takes a grocery order and the flow a customer expects: browse, choose, order and receive. The Play Store listing is the public record of the app, and the download count shown there is a store figure rather than an ITMAITY result. The project sits in our mobile work alongside the other Android apps, and it shows how we build a customer app with the ordering flow rather than only screens. If you are planning a grocery or delivery app, the first questions are the catalogue, the delivery area and what happens when an item is out of stock. The app is part of our mobile portfolio, and the same team builds the admin side that keeps the catalogue and orders current.',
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
    answer:
      'Bahala Lottery is an Android app built by ITMAITY and published on Google Play. It is a result and information app for lottery participants, and the listing on the Play Store is the public record of what it does. The download count shown on the store is a store figure rather than an ITMAITY result, and this case study does not describe any outcome for a user. The project sits in our mobile portfolio alongside the other Android apps and shows the same discipline: a clear single task, a phone-first flow and a store release handled properly. If you are planning an app in a regulated category, the useful first step is confirming the store policy before design begins. For any regulated app the store policy check comes before design, because a rejected build costs more than a careful launch.',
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
