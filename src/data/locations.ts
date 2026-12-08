export type LocationFaq = {
  question: string;
  answer: string;
};

export type LocationProof = {
  title: string;
  body: string;
  caseStudy?: string;
  link?: { label: string; href: string };
};

export type LocationService = {
  label: string;
  href: string;
  note: string;
};

export type LocationPage = {
  slug: string;
  city: string;
  district: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  summary: string;
  intro: string;
  answer?: string;
  proof: LocationProof[];
  services: LocationService[];
  posts: string[];
  faqs: LocationFaq[];
};

export const locations: LocationPage[] = [
  {
    slug: 'siliguri',
    city: 'Siliguri',
    district: 'Darjeeling district',
    title: 'CCTV, Networking and IT Services in Siliguri | ITMAITY',
    description:
      'CCTV, LAN, Wi-Fi, hardware and on-site IT support in Siliguri from the ITMAITY team in Raiganj, with a documented field deployment in the city.',
    eyebrow: 'Siliguri',
    h1: 'CCTV, networking and IT services in Siliguri.',
    summary:
      'Field IT work in Siliguri, delivered from the Raiganj base with a written scope and a tested handover.',
    intro:
      'ITMAITY works in Siliguri from our Raiganj base. Our published field list includes a site in Siliguri, Darjeeling district, and we take on CCTV, LAN, Wi-Fi, hardware and on-site support work in the city by arrangement. Every job starts with a site survey and a written scope.',
    answer:
      'ITMAITY provides CCTV, LAN, Wi-Fi, computer hardware and on-site IT support in Siliguri, working from the Raiganj base. Our published field list includes a site in Siliguri, Darjeeling district, as part of a multi-location rollout. We do not publish the client name, site photos or internal details without approval. There is no office in Siliguri: the team travels for surveyed work, and the travel terms are confirmed in the written quote. Every job starts with a site survey, then a written scope that lists the cameras, data points, hardware and support included. The same team handles installation, testing and handover, so the site is not left with an unlabelled rack or a recorder nobody can operate. Software and website work for a Siliguri business is delivered by the same company, which means one point of contact for the field systems and the software behind them.',
    proof: [
      {
        title: 'Field deployment in Siliguri',
        body:
          'Our published field list includes a site in Siliguri, Darjeeling district, as part of a multi-location rollout. We do not publish the client name, site photos or internal details without approval.',
        link: { label: 'See the field deployments', href: '/field-projects/' },
      },
    ],
    services: [
      {
        label: 'CCTV installation and maintenance',
        href: '/cctv-installation-raiganj/',
        note: 'Camera planning, recording, mobile viewing and maintenance for shops, offices and institutions.',
      },
      {
        label: 'LAN, Wi-Fi and structured cabling',
        href: '/network-installation-raiganj/',
        note: 'Data points, switches, routers, Wi-Fi coverage and a labelled handover for the office.',
      },
      {
        label: 'Computer hardware supply',
        href: '/computer-hardware-raiganj/',
        note: 'Desktops, laptops, printers, scanners and networking hardware, configured before delivery.',
      },
      {
        label: 'On-site support and AMC',
        href: '/it-support-amc-raiganj/',
        note: 'Preventive checks and support for the CCTV, network and computer systems we install.',
      },
      {
        label: 'Software and website development',
        href: '/services/',
        note: 'Business sites, custom software and the ITMAITY products, delivered by the same Raiganj team.',
      },
    ],
    posts: ['lan-cabling-wifi-small-office-north-bengal'],
    faqs: [
      {
        question: 'Do you have an office in Siliguri?',
        answer:
          'No. The team is based in Raiganj and travels to Siliguri for surveyed work. The address and the travel terms are confirmed in the written quote.',
      },
      {
        question: 'Do you install CCTV in Siliguri?',
        answer:
          'Yes, by arrangement. We survey the site, agree the camera positions and recording, and send a written quote before installation.',
      },
      {
        question: 'How does travel affect the quote?',
        answer:
          'Travel and site requirements are listed in the quote. A single site and a multi-location rollout are planned differently, so the scope is agreed before the price.',
      },
      {
        question: 'Can you support a system you did not install?',
        answer:
          'We can inspect it first. If the system is serviceable, we quote the maintenance. If it is not, we explain why before you commit.',
      },
      {
        question: 'Can you handle software work for a Siliguri business?',
        answer:
          'Yes. Website, software and product work is handled by the same team, with the scope and support terms agreed in writing.',
      },
    ],
  },
  {
    slug: 'malda',
    city: 'Malda',
    district: 'Malda district',
    title: 'Clinic Software and IT Services in Malda | ITMAITY',
    description:
      'Clinic websites, clinic software, billing and lab software, and field IT work in Malda from ITMAITY, with a documented clinic project in the city.',
    eyebrow: 'Malda',
    h1: 'Clinic software and IT services in Malda.',
    summary:
      'A documented clinic website in Malda, plus clinic software, billing, lab software and field IT work by arrangement.',
    intro:
      'Our documented work in Malda is a clinic website for Dr. Rajdeep Baby Care, a child specialist practice. From Raiganj, we also take on clinic software, billing, lab software and field IT work in Malda by arrangement. We do not claim a local deployment that we cannot show.',
    answer:
      'ITMAITY serves clinics and businesses in Malda from the Raiganj base. Our documented work in the city is a clinic website for Dr. Rajdeep Baby Care, a child specialist practice: a public site built around the child specialist service and the parent route to contact, not a patient portal we cannot show. From Raiganj we also take on clinic management software, billing software, pathology lab software and field IT work in Malda by arrangement. We do not claim a CCTV or network deployment in Malda that we cannot evidence, so this page keeps the proof to the clinic project and lists the rest as available work. Every project starts with a written scope that states what is included, and the software work is delivered remotely with calls and screen sharing. If you run a clinic in Malda and want to compare systems, the useful first step is a demo with your own patient and billing flow.',
    proof: [
      {
        title: 'Dr. Rajdeep Baby Care',
        body:
          'A pediatric clinic website for a practice in Malda, built around the child specialist service and the parent route to contact. The case study describes the public site and does not claim appointment or patient-portal features that are not visible.',
        caseStudy: 'dr-rajdeep-baby-care',
      },
    ],
    services: [
      {
        label: 'Clinic management software',
        href: '/products/clinic-management-software/',
        note: 'Appointments, patient records, prescriptions, billing and follow-ups for a clinic.',
      },
      {
        label: 'Website development',
        href: '/services/web-development/',
        note: 'Clinic, business and catalogue sites with a clear contact and enquiry path.',
      },
      {
        label: 'Billing software',
        href: '/products/billing-software/',
        note: 'GST invoices, barcode POS, stock and dues for a shop or small business.',
      },
      {
        label: 'Pathology lab software',
        href: '/products/pathology-lab-software/',
        note: 'Registration, worklists, results, reports and home collection for a lab.',
      },
      {
        label: 'CCTV, network and hardware',
        href: '/services/',
        note: 'Field work in Malda is quoted after a site survey. No local deployment is claimed here.',
      },
    ],
    posts: ['computer-shop-or-online-order'],
    faqs: [
      {
        question: 'Do you have an office in Malda?',
        answer:
          'No. The team is based in Raiganj. Malda work is planned as a site visit and confirmed in the written scope.',
      },
      {
        question: 'Can you build a clinic website in Malda?',
        answer:
          'Yes. The Dr. Rajdeep Baby Care site is a Malda clinic project in our portfolio. A new site starts with the clinic services, the location and the contact path.',
      },
      {
        question: 'Do you install CCTV in Malda?',
        answer:
          'We take on field work in Malda by arrangement. We do not claim a CCTV deployment in Malda that we cannot show, so the first step is a site survey and a written scope.',
      },
      {
        question: 'Can you support a clinic software setup remotely?',
        answer:
          'Where the issue can be handled remotely, yes. Setup, training and anything that needs a physical check are planned with the clinic.',
      },
      {
        question: 'How do we start a project in Malda?',
        answer:
          'Send the requirement, the site or clinic type and the outcome you need. We will confirm what can be handled and send a written scope.',
      },
    ],
  },
  {
    slug: 'balurghat',
    city: 'Balurghat',
    district: 'South Dinajpur district',
    title: 'CCTV, Networking and IT Support in Balurghat | ITMAITY',
    description:
      'CCTV, LAN, Wi-Fi, computer hardware and on-site IT support in Balurghat from ITMAITY, with a documented field deployment in South Dinajpur district.',
    eyebrow: 'Balurghat',
    h1: 'CCTV, networking and IT support in Balurghat.',
    summary:
      'Field IT work in Balurghat, delivered from the Raiganj base with a written scope and a tested handover.',
    intro:
      'ITMAITY works in Balurghat from our Raiganj base. Our published field list includes a site in Balurghat, South Dinajpur, and we take on CCTV, LAN, Wi-Fi, hardware and support work in the city by arrangement. The first step is a site survey and a written scope, not a package price.',
    answer:
      'ITMAITY provides CCTV, LAN, Wi-Fi, computer hardware and on-site IT support in Balurghat, working from the Raiganj base. Our published field list includes a site in Balurghat, South Dinajpur, as part of a multi-location rollout. We do not publish the client name, site photos or internal details without approval. There is no office in Balurghat: the team travels for surveyed work, and the travel terms are confirmed in the written quote. The first step is a site survey, not a package price, because the camera count, the cable route and the power arrangement decide the work. After the survey we send a written scope that lists the cameras, data points, hardware and support included, then install, test and hand over. The same team supports the system afterwards, so a support call does not start from zero.',
    proof: [
      {
        title: 'Field deployment in Balurghat',
        body:
          'Our published field list includes a site in Balurghat, South Dinajpur, as part of a multi-location rollout. We do not publish the client name, site photos or internal details without approval.',
        link: { label: 'See the field deployments', href: '/field-projects/' },
      },
    ],
    services: [
      {
        label: 'CCTV installation and maintenance',
        href: '/cctv-installation-raiganj/',
        note: 'Camera planning, recording, mobile viewing and maintenance for shops, offices and institutions.',
      },
      {
        label: 'LAN, Wi-Fi and structured cabling',
        href: '/network-installation-raiganj/',
        note: 'Data points, switches, routers, Wi-Fi coverage and a labelled handover for the office.',
      },
      {
        label: 'Computer hardware supply',
        href: '/computer-hardware-raiganj/',
        note: 'Desktops, laptops, printers, scanners and networking hardware, configured before delivery.',
      },
      {
        label: 'On-site support and AMC',
        href: '/it-support-amc-raiganj/',
        note: 'Preventive checks and support for the CCTV, network and computer systems we install.',
      },
      {
        label: 'Software and website development',
        href: '/services/',
        note: 'Business sites, custom software and the ITMAITY products, delivered by the same Raiganj team.',
      },
    ],
    posts: ['lan-cabling-wifi-small-office-north-bengal'],
    faqs: [
      {
        question: 'Do you have an office in Balurghat?',
        answer:
          'No. The team is based in Raiganj and travels to Balurghat for surveyed work. The address and travel terms are confirmed in the written quote.',
      },
      {
        question: 'Do you install CCTV in Balurghat?',
        answer:
          'Yes, by arrangement. We survey the site, agree the camera positions and recording, and send a written quote before installation.',
      },
      {
        question: 'Can you support an existing network in Balurghat?',
        answer:
          'We can inspect it first. If it is serviceable, we quote the maintenance and the changes. If it is not, we explain the limitation before you commit.',
      },
      {
        question: 'How does a multi-site job work?',
        answer:
          'Each site is surveyed, installed and tested, with its own labels and handover notes. The schedule and travel are agreed in the written scope.',
      },
      {
        question: 'Can you handle software work for a Balurghat business?',
        answer:
          'Yes. Website, software and product work is handled by the same team, with the scope and support terms agreed in writing.',
      },
      {
        question: 'Do you provide AMC for a Balurghat office?',
        answer:
          'Where the site can be supported under a maintenance scope, yes. The agreement lists the systems covered, the visits and the response route.',
      },
    ],
  },
];

export const locationBySlug = Object.fromEntries(
  locations.map((location) => [location.slug, location]),
) as Record<string, LocationPage>;
