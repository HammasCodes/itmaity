export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductProof = {
  title: string;
  body: string;
  caseStudy?: string;
};

export type ProductLink = {
  label: string;
  href: string;
};

export type Product = {
  slug: string;
  index: string;
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  summary: string;
  intro: string;
  answer?: string;
  features: string[];
  forWho: string[];
  proof: ProductProof[];
  services: string[];
  fieldLinks: ProductLink[];
  posts: string[];
  comUrl: string;
  comLabel: string;
  demoMessage: string;
  faqs: ProductFaq[];
};

export const productsHub = {
  title: 'Billing, Clinic and Lab Software in Raiganj | ITMAITY',
  description:
    'Five ITMAITY software products for billing, pathology labs, clinics, hospitals and AI appointment booking, set up and supported locally from Raiganj.',
  eyebrow: 'Products',
  h1: 'Software products, supported from Raiganj.',
  intro:
    'ITMAITY builds and runs five software products for billing, pathology labs, clinics, hospitals and AI appointment booking. The full product detail lives on itmaity.com. This page is the local route: what each product does, the projects that show it, and how setup and support work from Raiganj.',
  answer:
    'ITMAITY builds and runs five software products from Raiganj: billing software for shops and traders, pathology lab software for diagnostic labs, clinic management for clinics and dental practices, hospital management for facilities with inpatient wards, and an AI booking agent for calls and WhatsApp. Each product is used in live work rather than a mockup. Billing covers GST invoices, barcode POS, stock and dues. The lab product covers registration, worklists, results and reports. Clinic management covers appointments, records, prescriptions and billing. Hospital management covers the bed board, admission, hour-wise bed charging and pharmacy stock. The AI booking agent offers real free slots and hands over to a person. Setup, training and support are handled locally. No prices are published here, because a quote follows the demo and the scope you actually need. The demo uses your own items, tests or appointments, so the decision is based on your own work rather than a sample.',
};

export const products: Product[] = [
  {
    slug: 'billing-software',
    index: '01',
    name: 'Billing software',
    title: 'Billing Software in Raiganj | GST and POS | ITMAITY',
    description:
      'Billing software in Raiganj for GST invoices, barcode POS, stock, dues and WhatsApp receipts, with setup and local support from the ITMAITY team.',
    eyebrow: 'Billing software',
    h1: 'Billing software in Raiganj.',
    summary:
      'GST invoices, barcode POS, stock, dues and WhatsApp receipts in one cloud app.',
    intro:
      'ITMAITY Billing Software is a cloud billing and POS application for shops, traders and small businesses. It creates GST invoices with HSN and SAC codes, bills by barcode, tracks stock and dues, and sends receipts on WhatsApp. The Raiganj team can set it up, import your item list and train the counter staff.',
    answer:
      'ITMAITY Billing Software is a cloud billing and POS application for shops, traders and small businesses. It creates GST invoices with HSN and SAC codes, a CGST and SGST split and your letterhead, bills by barcode, tracks stock and dues, and sends receipts on WhatsApp. The item catalogue, tax rates, users and counter hardware are set up before training. The local team imports your item list, trains the counter staff and supports the system after go-live. The product covers inventory, customer ledgers, part payments, reports and role-based access. It runs in a browser on a computer, tablet or phone. The full feature detail and a live demo are on itmaity.com. No prices are published here; the written quote follows the demo and the scope. The demo uses your own items, so you see the invoice, stock and profit report before you commit.',
    features: [
      'GST tax invoices with HSN and SAC codes, CGST and SGST split, and your letterhead',
      'Counter POS with barcode scanning or item search',
      'Inventory with categories, brands, purchase and sale rates, margins and low stock alerts',
      'Dues, part payments and a customer ledger',
      'WhatsApp receipts sent from the billing screen',
      'Sales, profit and stock reports with Excel export',
      'Role-based access for the counter, store room and accounts desk',
      'Bulk import and export, cloud backup and multi-device login',
    ],
    forWho: [
      'Retail shops and kirana counters',
      'Traders and distributors with credit customers',
      'Small manufacturers with repeat buyers',
      'Multi-counter shops that need one set of books',
      'Service and repair counters that bill parts and labour',
      'Owner-run businesses that want stock and dues visible',
    ],
    proof: [
      {
        title: 'HRACFI Billing',
        body:
          'A live cloud billing, invoice and GST accounting system built for HRACFI. The case study describes the public scope. No customer invoices or financial data are published.',
        caseStudy: 'hracfi-billing',
      },
    ],
    services: ['software-development', 'erp-crm', 'cloud-devops', 'cybersecurity'],
    fieldLinks: [
      { label: 'Computer hardware for the counter', href: '/computer-hardware-raiganj/' },
      { label: 'Network installation for multi-counter shops', href: '/network-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    posts: ['billing-software-raiganj-shop'],
    comUrl: 'https://itmaity.com/billing-software/',
    comLabel: 'Full billing software detail on itmaity.com',
    demoMessage: 'Hi ITMAITY, I would like a demo of ITMAITY Billing Software.',
    faqs: [
      {
        question: 'Does the billing software create GST invoices?',
        answer:
          'Yes. Invoices carry your GSTIN, buyer details, HSN or SAC codes, the tax rate and a CGST and SGST split. Your accountant should confirm the tax treatment for what you sell.',
      },
      {
        question: 'Can it bill by barcode at the counter?',
        answer:
          'Yes. Scan a barcode or search by name, set the quantity, and the rate and tax come from the item catalogue. The same screen takes part payments and round off.',
      },
      {
        question: 'Can I import my existing item list?',
        answer:
          'Yes, products can be imported from Excel or CSV. If you are moving from another billing app, tell us during the demo and we will check what can be carried across.',
      },
      {
        question: 'Does it work on more than one device?',
        answer:
          'It runs in a browser, so the same books can open on a computer, tablet or phone. The number of users and counters is confirmed in the written quote.',
      },
      {
        question: 'How do I get a demo?',
        answer:
          'Send a few products you sell on WhatsApp. We show the invoice, stock and profit report with your kind of items, then confirm the scope and a written quote.',
      },
      {
        question: 'How much does billing software cost?',
        answer:
          'The price depends on the number of counters, the users, the item count, the hardware, the data to import and the support plan. A single-counter shop and a multi-counter store with barcode billing are different scopes. We send a written quote after the demo, and we do not publish a fixed price because it would hide those items.',
      },
    ],
  },
  {
    slug: 'pathology-lab-software',
    index: '02',
    name: 'Pathology lab software',
    title: 'Pathology Lab Software for Labs in North Bengal | ITMAITY',
    description:
      'Pathology lab software in North Bengal for registration, billing, worklists, results, reports and home collection, with live lab installations.',
    eyebrow: 'Pathology lab software',
    h1: 'Pathology lab software in North Bengal.',
    summary:
      'Registration, billing, worklists, results, authorisation and reports in one lab workflow.',
    intro:
      'ITMAITY Pathology Lab Software runs the lab from patient registration and billing through sample worklists, result entry, pathologist authorisation and report delivery. It is used in live lab installations, not a demo mockup. The full product detail is on itmaity.com, and the local team handles setup, training and support.',
    answer:
      'ITMAITY Pathology Lab Software runs the lab from patient registration and billing through sample worklists, result entry, pathologist authorisation and report delivery. The patient record follows the sample from the front desk to the bench and the report room, so the lab does not track the same test in two registers. The product covers billing, dues, home collection, a doctor referral ledger, a test catalogue and quality control records. Reports can use your letterhead, signature and branding, and can be printed, downloaded or shared after authorisation. It is used in live lab installations, including TruCare Diagnostic and the ITMAITY Lab System. The full product detail is on itmaity.com. No patient data or test volumes are published here. Setup, training and support are handled by the Raiganj team. The demo uses your test catalogue and report format.',
    features: [
      'Patient registration with visit history and referring doctor',
      'Billing, estimates, dues and part payments',
      'Sample worklists with pending, in progress and ready states',
      'Result entry against reference ranges',
      'Pathologist review, authorisation and sign-off',
      'Branded report printing, download and sharing',
      'Home collection scheduling and collection status',
      'Doctor referral ledger, test catalogue and quality control records',
      'Finance, collections and consumable stock views',
    ],
    forWho: [
      'Pathology laboratories',
      'Diagnostic centres with an in-house lab',
      'Polyclinics that run lab tests',
      'Hospital laboratories with an external reporting desk',
    ],
    proof: [
      {
        title: 'TruCare Diagnostic Lab',
        body:
          'A live pathology laboratory system covering registration, billing, worklists, results, sign-off and reports. No patient data or test volumes are published.',
        caseStudy: 'trucare-diagnostic',
      },
      {
        title: 'ITMAITY Lab System',
        body:
          'The diagnostic platform behind the lab projects, with a separate live installation. The case study records the project and what the live system covers.',
        caseStudy: 'itmaity-lab',
      },
    ],
    services: ['software-development', 'cloud-devops', 'cybersecurity'],
    fieldLinks: [
      { label: 'Network installation for the lab', href: '/network-installation-raiganj/' },
      { label: 'Computer hardware for the desk and bench', href: '/computer-hardware-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    posts: [],
    comUrl: 'https://itmaity.com/pathology-lab-software/',
    comLabel: 'Full pathology lab software detail on itmaity.com',
    demoMessage: 'Hi ITMAITY, I would like a demo of ITMAITY Pathology Lab Software.',
    faqs: [
      {
        question: 'Does it handle home sample collection?',
        answer:
          'Yes. Home collection can be scheduled with the address and slot, assigned to collection staff, and tracked back into the lab workflow.',
      },
      {
        question: 'Can reports be printed on our letterhead?',
        answer:
          'Yes. Reports can use your letterhead, signature and branding, and can be printed, downloaded or shared after authorisation.',
      },
      {
        question: 'Does it support doctor referrals?',
        answer:
          'Yes. The referral ledger keeps referring doctors and their referrals on record, with a referral-wise billing view for settlement.',
      },
      {
        question: 'Can we import our test catalogue?',
        answer:
          'Tests, panels, prices and reference ranges can be set up in the catalogue. The import route depends on the format of your existing list and is checked during onboarding.',
      },
      {
        question: 'How is patient data protected?',
        answer:
          'The product uses role-based access and encrypted connections, with cloud backup. The exact setup and access rules are confirmed during onboarding and in the written scope.',
      },
      {
        question: 'How much does pathology lab software cost?',
        answer:
          'The price depends on the number of users, the test catalogue, the report formats, the sample and worklist workflow, the data to import and the support plan. A single-collection lab and a multi-centre lab with home collection are different scopes. We quote after the demo, against a written scope.',
      },
    ],
  },
  {
    slug: 'clinic-management-software',
    index: '03',
    name: 'Clinic management software',
    title: 'Clinic Management Software for Clinics in Raiganj | ITMAITY',
    description:
      'Clinic management software in Raiganj for appointments, patient records, prescriptions, billing and follow-ups, with setup and local support.',
    eyebrow: 'Clinic management software',
    h1: 'Clinic management software in Raiganj.',
    summary:
      'Appointments, queue, patient records, prescriptions, billing and follow-ups in one login.',
    intro:
      'ITMAITY Clinic Management Software covers appointments, the daily queue, patient records, prescriptions, billing and follow-ups in one login. It is built for clinics that still run part of the day on paper. The product detail is on itmaity.com, and the Raiganj team handles setup, training and support.',
    answer:
      'ITMAITY Clinic Management Software covers appointments, the daily queue, patient records, prescriptions, billing and follow-ups in one login. It is built for clinics that still run part of the day on paper. The product includes dental charting, visit history, GST billing with dues, role-based access and WhatsApp follow-up reminders. The clinic sets the users, modules and appointment rules during onboarding. The Raiganj team handles setup, training and support. The full feature detail and a demo are on itmaity.com. The healthcare projects in our portfolio include BCD Medicare, Dr. Rajdeep Baby Care, Dr. Abhishek Bhaumik and The Health Care; they show the clinic and diagnostic work we build for, and are not presented as clinic software installations. No patient data is published. The demo uses your appointment and billing flow, so you can see the queue before you commit.',
    features: [
      'Appointments and the daily queue',
      'Patient records with visit history',
      'Dental charting for tooth-by-tooth findings',
      'Prescriptions and follow-up notes',
      'GST billing with dues and part payments',
      'WhatsApp follow-up reminders',
      'Role-based access for reception, doctor and accounts',
      'Reports for the clinic day and collections',
    ],
    forWho: [
      'Dental clinics',
      'General practice clinics',
      'Specialist practices',
      'Polyclinics with multiple consulting rooms',
    ],
    proof: [
      {
        title: 'Healthcare projects in the portfolio',
        body:
          'BCD Medicare, Dr. Rajdeep Baby Care and Dr. Abhishek Bhaumik are clinic websites in our portfolio. The Health Care is a diagnostic centre and polyclinic site. These show the healthcare work we build for; they are not presented as clinic software installations.',
        caseStudy: 'the-health-care',
      },
    ],
    services: ['web-development', 'software-development', 'ai-automation'],
    fieldLinks: [
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Network installation for the clinic', href: '/network-installation-raiganj/' },
      { label: 'Computer hardware for the front desk', href: '/computer-hardware-raiganj/' },
    ],
    posts: [],
    comUrl: 'https://itmaity.com/clinic-management-software/',
    comLabel: 'Full clinic management software detail on itmaity.com',
    demoMessage: 'Hi ITMAITY, I would like a demo of ITMAITY Clinic Management Software.',
    faqs: [
      {
        question: 'Does it handle dental charting?',
        answer:
          'Yes. The clinic product includes tooth-by-tooth dental charting alongside appointments, records, prescriptions and billing.',
      },
      {
        question: 'Can patients book appointments?',
        answer:
          'Appointments and the daily queue are part of the product. Online booking and AI-assisted booking are separate options and are confirmed in the scope.',
      },
      {
        question: 'Does it send WhatsApp reminders?',
        answer:
          'Follow-up reminders on WhatsApp are part of the product description. The WhatsApp account and message rules are confirmed during setup.',
      },
      {
        question: 'Can we move paper records into the system?',
        answer:
          'Patient records can be created during onboarding, and existing digital lists can be imported where the format allows. A full paper archive is a separate decision and is scoped before any migration.',
      },
      {
        question: 'How do we start?',
        answer:
          'Ask for a demo with your appointment and billing flow. We confirm the users, the modules and the setup, then send a written quote before anything starts.',
      },
      {
        question: 'How much does clinic management software cost?',
        answer:
          'The price depends on the number of doctors and counters, the modules, the appointment rules, the data to import and the support plan. A single-doctor clinic and a multi-specialty practice are different scopes. The written quote follows the demo, so it reflects the workflow you actually run.',
      },
    ],
  },
  {
    slug: 'hospital-management-software',
    index: '04',
    name: 'Hospital management software',
    title: 'Hospital Management Software in North Bengal | ITMAITY',
    description:
      'Hospital management software in North Bengal for bed boards, admission, hour-wise bed billing, running bills and pharmacy stock, with local support.',
    eyebrow: 'Hospital management software',
    h1: 'Hospital management software in North Bengal.',
    summary:
      'Bed board, admission and discharge, hour-wise bed charges, one running bill and pharmacy stock.',
    intro:
      'ITMAITY Hospital Management Software covers the bed board, admission and discharge, hour-wise bed charges, one running bill per patient, and pharmacy stock with batch and expiry. It is a product for hospitals and nursing homes with inpatient wards. The full detail and a demo are available on itmaity.com.',
    answer:
      'ITMAITY Hospital Management Software covers the bed board, admission and discharge, hour-wise bed charges, one running bill per patient, and pharmacy stock with batch and expiry. It is a product for hospitals and nursing homes with inpatient wards. The bed board shows occupancy, and the bill builds from the time spent in the bed rather than a flat day charge. Pharmacy stock tracks batch and expiry, and billing, payments and dues sit on the same patient record. Role-based access separates the ward, billing and pharmacy. The full detail and a demo are on itmaity.com. We do not publish a hospital installation we cannot show. The Health Care is a diagnostic centre and polyclinic website in our portfolio, not a hospital management installation. Deployment depends on the hospital network and data rules, and is confirmed in the written scope.',
    features: [
      'Live bed board with occupancy',
      'Admission and discharge workflow',
      'Bed charges that build by the hour',
      'One running bill per patient',
      'Pharmacy stock with batch and expiry',
      'Billing, payments and dues',
      'Role-based access for the ward, billing and pharmacy',
      'Operational reports for the hospital day',
    ],
    forWho: [
      'Hospitals with inpatient wards',
      'Nursing homes',
      'Day-care centres with beds',
      'Multi-specialty facilities that need one billing record',
    ],
    proof: [
      {
        title: 'What we can show',
        body:
          'We do not publish a hospital management installation that we cannot show. The product detail and demo are on itmaity.com. The Health Care is a diagnostic centre and polyclinic website in our healthcare portfolio; it is a website project, not a hospital management installation.',
        caseStudy: 'the-health-care',
      },
    ],
    services: ['software-development', 'erp-crm', 'cloud-devops'],
    fieldLinks: [
      { label: 'Network installation for the ward and desk', href: '/network-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Computer hardware for the hospital desk', href: '/computer-hardware-raiganj/' },
    ],
    posts: [],
    comUrl: 'https://itmaity.com/hospital-management-software/',
    comLabel: 'Full hospital management software detail on itmaity.com',
    demoMessage: 'Hi ITMAITY, I would like a demo of ITMAITY Hospital Management Software.',
    faqs: [
      {
        question: 'Does it calculate bed charges by the hour?',
        answer:
          'Yes. The product description lists hour-wise bed billing, so a patient bill reflects the time spent in the bed rather than a flat day charge.',
      },
      {
        question: 'Can it manage pharmacy stock?',
        answer:
          'Yes. Pharmacy stock is part of the product, with batch and expiry tracking. The pharmacy workflow is confirmed during the demo.',
      },
      {
        question: 'Is it suitable for a small nursing home?',
        answer:
          'The product is built for facilities with inpatient beds. A small nursing home may use fewer modules, but the bed and billing workflow still needs to match the ward.',
      },
      {
        question: 'Can we see a demo before committing?',
        answer:
          'Yes. Ask for a demo on WhatsApp or through the contact page. The demo uses the ward and billing flow you describe, and the quote follows the scope.',
      },
      {
        question: 'Do you install it on our server or in the cloud?',
        answer:
          'The deployment depends on the hospital, the network and the data rules. We confirm the hosting and access model in the written scope before setup.',
      },
      {
        question: 'How much does hospital management software cost?',
        answer:
          'The price depends on the number of beds, the wards, the users, the modules, the pharmacy setup and the data to import. A small nursing home and a multi-specialty hospital are different scopes. We send a written quote after the demo, and the deployment choice is part of that scope.',
      },
    ],
  },
  {
    slug: 'ai-appointment-booking-software',
    index: '05',
    name: 'AI appointment booking',
    title: 'AI Appointment Booking Software in Raiganj | ITMAITY',
    description:
      'AI appointment booking software in Raiganj for patient calls and WhatsApp chats, with free-slot offers, booking, rescheduling and human handover.',
    eyebrow: 'AI appointment booking',
    h1: 'AI appointment booking software in Raiganj.',
    summary:
      'An AI receptionist that answers patient calls and WhatsApp chats, books the slot and hands over to a person.',
    intro:
      'ITMAITY AI Booking Agent answers patient calls and WhatsApp chats, offers the slots that are actually free, books or reschedules the appointment, and hands over to a person when asked. It is built for clinics that lose bookings when the front desk is busy. The product detail and a demo are on itmaity.com.',
    answer:
      'ITMAITY AI Booking Agent answers patient calls and WhatsApp chats, offers the slots that are actually free, books or reschedules the appointment, and hands over to a person when asked. It is built for clinics that lose bookings when the front desk is busy. The agent works with the clinic appointment rules, so it does not offer a slot the clinic cannot keep. It keeps a record of the conversation and the booking. When a request is outside its rules, it hands over instead of guessing. The handover path is part of the setup, not an afterthought. The product detail and a demo are on itmaity.com. We start with your real appointment rules and sample calls or chats, and the demo shows how the agent handles them before you commit. WhatsApp account and message rules are confirmed during setup.',
    features: [
      'Answers patient calls and WhatsApp chats',
      'Offers the slots that are actually free',
      'Books, reschedules and confirms the appointment',
      'Hands over to a person when asked',
      'Works with the clinic appointment rules',
      'Keeps a record of the conversation and the booking',
    ],
    forWho: [
      'Clinics with a busy front desk',
      'Diagnostic centres taking test bookings',
      'Small hospitals with appointment lines',
      'Appointment-based practices that miss calls after hours',
    ],
    proof: [
      {
        title: 'What we can show',
        body:
          'The AI booking product is documented on itmaity.com. Ask for a demo with your own slot rules and call flow. We do not publish a deployment that we cannot show.',
      },
    ],
    services: ['ai-automation', 'software-development', 'mobile-apps'],
    fieldLinks: [
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Network installation for the clinic', href: '/network-installation-raiganj/' },
    ],
    posts: [],
    comUrl: 'https://itmaity.com/ai-appointment-booking-software/',
    comLabel: 'Full AI appointment booking detail on itmaity.com',
    demoMessage: 'Hi ITMAITY, I would like a demo of the ITMAITY AI Booking Agent.',
    faqs: [
      {
        question: 'Does it answer phone calls?',
        answer:
          'Yes. The product is described as an AI receptionist that answers patient calls and books the slot. The call flow and the handover rules are confirmed in the demo.',
      },
      {
        question: 'Does it work on WhatsApp?',
        answer:
          'Yes. WhatsApp is part of the product description. The WhatsApp account and message rules are confirmed during setup.',
      },
      {
        question: 'What happens when it cannot answer?',
        answer:
          'It hands over to a person when asked or when the request is outside its rules. The handover path is part of the setup, not an afterthought.',
      },
      {
        question: 'Can it reschedule an appointment?',
        answer:
          'Yes. Booking, rescheduling and confirmation are part of the product description. The clinic decides which slots and rules the agent can use.',
      },
      {
        question: 'How do we train it on our slots?',
        answer:
          'We start with your real appointment rules and a set of sample calls or chats. The demo shows how the agent handles them before you commit.',
      },
      {
        question: 'How much does AI appointment booking cost?',
        answer:
          'The price depends on the channels, the call volume, the appointment rules, the integrations with your practice software and the handover setup. A single clinic and a multi-branch practice are different scopes. We quote after the demo, against the flow you actually run, and any telephony or messaging costs stay separate.',
      },
    ],
  },
];

export const productBySlug = Object.fromEntries(
  products.map((product) => [product.slug, product]),
) as Record<string, Product>;
