export type FieldPageSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type FieldPageFaq = {
  question: string;
  answer: string;
};

export type FieldPageLink = {
  label: string;
  href: string;
};

export type FieldPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  answer: string;
  serviceType: string;
  sections: FieldPageSection[];
  faqs: FieldPageFaq[];
  related: FieldPageLink[];
};

export const fieldPages: FieldPage[] = [
  {
    slug: 'cctv-installation-raiganj',
    title: 'CCTV Installation in Raiganj | Shop, Office, Home | ITMAITY',
    description:
      'CCTV installation in Raiganj for shops, offices and homes. Camera supply, cabling, recording, mobile viewing, AMC and repair by ITMAITY.',
    eyebrow: 'CCTV installation',
    h1: 'CCTV installation in Raiganj.',
    intro:
      'ITMAITY plans, installs and maintains CCTV systems for shops, offices, homes and institutions in Raiganj and across North Bengal. We start with the site, agree the camera positions and recording, then install and hand over a system you can actually use.',
    answer:
      'ITMAITY installs CCTV systems in Raiganj and across North Bengal for shops, offices, homes and institutions. The work starts with a site survey: we check the entry and exit points, the counter, the stock or cash area, the lighting, the cable routes and the recorder location. You get a written scope that lists the camera positions, camera type, recorder and storage, cabling and handover. We install dome, bullet and IP cameras, configure recording and mobile viewing, label the channels and test every camera before handover. Maintenance covers cleaning, recording and storage checks, cabling and support. The cost depends on the camera count, camera type, recorder and storage, cable length, site conditions and whether maintenance is included. There is no fixed package without a survey. If you are comparing quotes, ask for the same line items from each installer.',
    serviceType: 'CCTV installation and maintenance',
    sections: [
      {
        heading: 'The site survey comes first',
        body: [
          'A camera plan made without looking at the site usually misses the counter, the gate or the stock room. We visit the site, check the entry and exit points, the lighting, the cable routes and where the recorder can sit safely.',
          'You get a written scope before work starts: camera positions, camera type, recorder and storage, cabling route, and what is included in the handover.',
        ],
        bullets: [
          'Entry, exit, counter, corridor and storage coverage',
          'Indoor and outdoor positions, with the mounting height agreed',
          'Cable routes that avoid damage and unnecessary drilling',
          'Recorder and storage location with power and ventilation',
        ],
      },
      {
        heading: 'Cameras, recording and viewing',
        body: [
          'We install dome and bullet cameras for general coverage and IP cameras where the site needs higher detail or a network-based setup. The recorder and storage are sized for the number of cameras and the retention you need.',
          'Mobile viewing is configured on the devices you choose, and we show you how to check a live view, play back a recording and export a clip before we leave.',
        ],
      },
      {
        heading: 'Installation and handover',
        body: [
          'Cabling, mounting, configuration and testing are handled by our team. At handover we check every camera, confirm the recording, label the channels and leave you with the details you need for support.',
        ],
        bullets: [
          'Mounting and cabling for each camera',
          'Recorder configuration and recording checks',
          'Mobile and desktop viewing setup',
          'Channel labels, handover walkthrough and support contact',
        ],
      },
      {
        heading: 'Maintenance after installation',
        body: [
          'A CCTV system needs more than a one-time install. Lenses collect dust, cables move, storage fills and recordings fail quietly. Our maintenance visits check the cameras, recording, storage and cabling, and we tell you what needs attention.',
          'We support the systems we install in Raiganj and the surrounding areas, and we take on field work at other locations across India.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does CCTV installation cost in Raiganj?',
        answer:
          'The cost depends on the number of cameras, camera type, cabling length, recorder and storage. We survey the site and send a written quote before work starts. There is no fixed package that fits every shop or office.',
      },
      {
        question: 'How many cameras do I need?',
        answer:
          'It depends on the layout. A small shop may need two to four cameras for the counter, entry and stock area. A larger office or campus needs a survey. We map the coverage first and then recommend the count.',
      },
      {
        question: 'Can I view the cameras on my phone?',
        answer:
          'Yes, where the recorder and network support it. We configure mobile viewing and show you how to check live view, playback and export a clip before handover.',
      },
      {
        question: 'Do you maintain CCTV systems installed by someone else?',
        answer:
          'We can inspect an existing system and tell you what is serviceable. We do not promise support for equipment we cannot verify, and we explain any limitation before taking on the maintenance.',
      },
      {
        question: 'Do you install CCTV outside Raiganj?',
        answer:
          'We take field work across North Bengal and at project sites in other states. Travel and site requirements are agreed in the written quote.',
      },
      {
        question: 'Where can I buy CCTV cameras in Raiganj?',
        answer:
          'ITMAITY supplies the cameras and the recorder as part of the installation, so the hardware, the cabling and the configuration come from one team. We do not sell loose cameras without fitting, because an unconfigured recorder and an unlabelled channel are the usual cause of a system nobody can use.',
      },
      {
        question: 'What does CCTV installation cost per camera?',
        answer:
          'A per-camera figure only makes sense once the camera type, the recorder channels, the cable length and the storage days are known. A dome camera and an IP camera do not cost the same, and the cable run can cost more than the camera. We quote the whole system, then show the per-camera figure inside it so you can compare.',
      },
      {
        question: 'How are CCTV AMC charges calculated?',
        answer:
          'The AMC depends on the number of cameras, the recorder, the number of visits a year and whether the site needs a same-day response. We list the assets covered, the checks, the visit frequency and what is chargeable, so the annual figure matches a written scope rather than a verbal promise.',
      },
      {
        question: 'Do you install CCTV for a shop with mobile viewing?',
        answer:
          'Yes. A shop system usually covers the entry, the counter and the stock or cash area, with mobile viewing on the owner phone. We set up the channels, label them and show you how to check live view and playback before handover.',
      },
    ],
    related: [
      { label: 'LAN and Wi-Fi installation', href: '/network-installation-raiganj/' },
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Field deployments', href: '/field-projects/' },
    ],
  },
  {
    slug: 'network-installation-raiganj',
    title: 'LAN and Network Installation in Raiganj | ITMAITY',
    description:
      'LAN, Wi-Fi and structured cabling in Raiganj. ITMAITY plans, installs, tests and supports office networks for businesses and institutions.',
    eyebrow: 'Network installation',
    h1: 'LAN, Wi-Fi and structured cabling in Raiganj.',
    intro:
      'ITMAITY designs and installs office networks in Raiganj and across North Bengal. That includes the cabling, switches, routers, Wi-Fi and the testing that tells you the network will hold up on a normal working day.',
    answer:
      'ITMAITY designs and installs office networks in Raiganj and across North Bengal. The work covers structured cabling, switches, routers, internet handoff, Wi-Fi access points, testing and a labelled handover. We start with a site survey: the number of desks and devices, the building, the cable routes, the power, the rack location and the areas that need Wi-Fi. You get a written scope before installation. We install and label each data point, configure the switch and router, place access points for coverage rather than convenience, and test the runs and Wi-Fi at the desks. The handover includes port labels, device details and a support route. Cost depends on the number of points, cable length, building conditions, switch and access point count, and testing. A small office can be a short job; a multi-floor or multi-site rollout needs a scheduled plan. We also handle multi-location field deployments across India.',
    serviceType: 'LAN, Wi-Fi and structured cabling',
    sections: [
      {
        heading: 'Plan the network around the workspace',
        body: [
          'The number of desks, the walls, the distance between floors and the devices on the network decide the design. We survey the site and agree where the cabling runs, where the rack or switch sits and which areas need Wi-Fi coverage.',
          'The plan covers data points, cable routes, switching, internet handoff and Wi-Fi access points. You see the scope before installation starts.',
        ],
      },
      {
        heading: 'Cabling, switching and Wi-Fi',
        body: [
          'We install structured cabling to the agreed points, terminate and label it, and test each run. Switches and routers are configured for the site, and Wi-Fi access points are placed for coverage rather than convenience.',
        ],
        bullets: [
          'Data cabling with labelled points and patch panels',
          'Switch, router and internet handoff configuration',
          'Wi-Fi coverage for offices, shops and institutions',
          'Testing and a simple handover document',
        ],
      },
      {
        heading: 'Testing and handover',
        body: [
          'A network is not finished when the cable is pulled. We test the runs, check the link speeds, confirm the Wi-Fi coverage and walk through the setup with the person who will manage it day to day.',
          'You get the port labels, device details and support contact, so a future change does not start from guesswork.',
        ],
      },
      {
        heading: 'Field deployments',
        body: [
          'Our field work is not limited to one office. We have set up the Swiggy Instamart office and worked at sites in Kolkata, Patna, Jamshedpur, Siliguri, Balurghat, Dehradun, Bathinda, Gorakhpur and Jabalpur.',
          'For multi-site work, the scope covers the survey, equipment, cabling, configuration, testing and a handover per site.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does LAN cabling take for an office?',
        answer:
          'It depends on the number of points, the building and the cable routes. A small office can be a short job; a multi-floor office needs a survey and a scheduled plan. We give the duration in the written quote.',
      },
      {
        question: 'Will the office network need downtime?',
        answer:
          'New cabling and new equipment can usually be installed alongside the existing setup. Where a change affects live work, we agree the window with you before starting.',
      },
      {
        question: 'Do you provide Wi-Fi coverage for a shop or office?',
        answer:
          'Yes. We place access points after checking the layout and the areas that need coverage, then test the result at the agreed points.',
      },
      {
        question: 'Can you handle a multi-location rollout?',
        answer:
          'Yes, subject to the locations and schedule. We plan each site, install and test it, and hand over the documentation for that site. The 12 locations listed on our field page are examples of this work.',
      },
      {
        question: 'Do you support the network after installation?',
        answer:
          'Yes. We offer on-site support and maintenance for the systems we install. The scope and response process are agreed in writing.',
      },
      {
        question: 'What does LAN cabling cost per point?',
        answer:
          'A per-point figure depends on the cable run, the wall or ceiling route, the switch and the termination work. A run above a false ceiling and a run through concrete are not the same job. We survey the route, count the points and quote the run, so the per-point figure is real rather than an estimate.',
      },
      {
        question: 'Do you set up office Wi-Fi as well as cabling?',
        answer:
          'Yes. We place the access points from the floor plan, test the coverage at the desks that matter and separate the guest network where the office needs it. A cabling job without a coverage test usually ends with a dead corner.',
      },
      {
        question: 'Can you add data points to an existing network?',
        answer:
          'Yes, where the existing switch has spare ports and the cable route allows it. We check the current setup first and tell you if a switch or a run needs replacing before adding points.',
      },
    ],
    related: [
      { label: 'CCTV installation', href: '/cctv-installation-raiganj/' },
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Network automation and server setup', href: '/services/network-automation/' },
      { label: 'Field deployments', href: '/field-projects/' },
    ],
  },
  {
    slug: 'computer-hardware-raiganj',
    title: 'Computer Hardware and Laptops in Raiganj | ITMAITY',
    description:
      'Computer hardware in Raiganj: desktops, laptops, printers, scanners, routers and accessories, supplied, configured and supported by ITMAITY.',
    eyebrow: 'Computer hardware',
    h1: 'Computer hardware and laptops in Raiganj.',
    intro:
      'ITMAITY supplies, configures and supports computer hardware from Raiganj. That includes desktops, laptops, tablets, printers, scanners, routers, switches and the accessories that keep an office running.',
    answer:
      'ITMAITY supplies, configures and supports computer hardware from Raiganj. That includes business desktops, laptops, tablets, monitors, printers, scanners, routers, switches and networking accessories. We help you choose the configuration for the work the machine has to do, not just the lowest price on a list. A billing counter, a design desk and a field laptop have different requirements. Where setup is included, we configure the operating system, user accounts, drivers, printer and network connection before handover. For office orders, we can label machines, record serial numbers and keep a simple asset list for support. Manufacturer warranty stays with the product; our support covers configuration, setup and the way the hardware works with your network and software. We do not publish prices because configurations and availability change. Send the specification or the work the machine has to do, and we will confirm availability and a written quote.',
    serviceType: 'Computer hardware supply and support',
    sections: [
      {
        heading: 'What we supply',
        body: [
          'We help you choose hardware for the work it has to do, not just the lowest price on a list. A billing counter, a design desk and a field laptop have different requirements, and the configuration should match.',
        ],
        bullets: [
          'Business desktops, monitors and all-in-one workstations',
          'Laptops and tablets for office and field work',
          'Printers, scanners and receipt units',
          'Routers, switches and networking accessories',
          'CCTV recording and storage hardware',
        ],
      },
      {
        heading: 'Configuration before delivery',
        body: [
          'Where the order includes setup, we configure the operating system, user accounts, drivers, printers and the network connection before handover. You receive a machine that is ready for the person who will use it.',
          'For office orders, we can label machines, record serial numbers and keep a simple asset list for support.',
        ],
      },
      {
        heading: 'Support and warranty',
        body: [
          'Manufacturer warranty stays with the product. Our support covers the configuration, the setup and the way the hardware works with your network and software. If a part fails, we help with the warranty process and the replacement.',
          'We do not publish prices on this page because configurations and availability change. Tell us what the machine has to do and we will send a written quote.',
        ],
      },
      {
        heading: 'Visit or request a quote',
        body: [
          'You can visit the office in Raiganj to discuss a requirement, or send the specification on WhatsApp. For bulk orders and office setups, we confirm availability, delivery and setup before you commit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where can I buy a laptop or desktop in Raiganj?',
        answer:
          'ITMAITY supplies desktops, laptops and office hardware from Raiganj. Send the specification or the work the machine has to do, and we will confirm availability and a written quote.',
      },
      {
        question: 'Which brands do you supply?',
        answer:
          'Availability depends on the requirement and the current stock. We confirm the brand and model in the quote instead of listing brands we may not have.',
      },
      {
        question: 'Do you configure the computer before delivery?',
        answer:
          'Yes, where setup is included in the order. We configure the operating system, accounts, drivers, printer and network connection, then hand over the machine ready to use.',
      },
      {
        question: 'Do you handle office bulk orders?',
        answer:
          'Yes. Tell us the number of machines, the users and the software they need. We confirm the configuration, delivery and setup schedule in writing.',
      },
      {
        question: 'Do you repair existing computers?',
        answer:
          'Our focus here is supply, configuration and support for the systems we provide. For repair work in Raiganj, use the computer and laptop repair page on itmaity.com.',
      },
    ],
    related: [
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'CCTV installation', href: '/cctv-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Computer repair in Raiganj', href: 'https://itmaity.com/computer-laptop-repair-raiganj/' },
    ],
  },
  {
    slug: 'it-support-amc-raiganj',
    title: 'On-Site IT Support and AMC in Raiganj | ITMAITY',
    description:
      'On-site IT support and annual maintenance in Raiganj for CCTV, office networks and computer systems installed by ITMAITY.',
    eyebrow: 'Support and maintenance',
    h1: 'On-site IT support and AMC in Raiganj.',
    intro:
      'ITMAITY provides on-site support and annual maintenance for the CCTV, network and computer systems we install. The aim is simple: a known contact, a recorded issue and a system that keeps working after the installation invoice is paid.',
    answer:
      'ITMAITY provides on-site IT support and annual maintenance for the CCTV, network and computer systems we install in Raiganj and across North Bengal. The scope is agreed for the site. It can cover CCTV camera, recorder and storage checks, network, switch and Wi-Fi checks, computer, printer and peripheral checks, and help with the software that runs on those systems. A preventive visit checks the things that fail quietly: recording, storage, cabling, dust, loose connections and Wi-Fi coverage. After a visit you get a short report of what was checked and what needs attention. You contact us by phone or WhatsApp with the site and the issue; we decide whether it can be handled remotely or needs a visit. We do not promise a response time on this page unless the staffing is confirmed. Parts and major repairs are quoted separately. The support terms are written into the maintenance agreement.',
    serviceType: 'On-site IT support and annual maintenance',
    sections: [
      {
        heading: 'What maintenance covers',
        body: [
          'The scope is agreed for the site. It can cover CCTV health checks, recording and storage checks, network and Wi-Fi checks, computer and printer checks, and help with the software that runs on those systems.',
        ],
        bullets: [
          'CCTV camera, recorder and storage checks',
          'Network, switch and Wi-Fi checks',
          'Computer, printer and peripheral checks',
          'A record of what was checked and what needs attention',
        ],
      },
      {
        heading: 'How a support request works',
        body: [
          'You contact us on phone or WhatsApp with the site and the issue. We ask the questions needed to understand it, then decide whether it can be handled remotely or needs a visit. The visit is scheduled with you.',
          'We do not promise a response time on this page unless the owner has confirmed the staffing for it. The support terms are written into the maintenance agreement.',
        ],
      },
      {
        heading: 'Preventive visits',
        body: [
          'Waiting for something to fail is not maintenance. Preventive visits check the things that fail quietly: recording, storage, cabling, dust, loose connections, Wi-Fi coverage and the health of the machines.',
          'After a visit you get a short report of what was checked and what we recommend. Parts and major repairs are quoted separately.',
        ],
      },
      {
        heading: 'How to start',
        body: [
          'Send the site address, the systems you have and the support you need. If the systems were installed by ITMAITY, tell us the site name so we can check the handover details. We will confirm the scope and the terms in writing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is included in an annual maintenance contract?',
        answer:
          'The agreement lists the systems covered, the checks, the number of visits, what is included remotely and what is charged separately. We do not sell a vague AMC and then surprise you with exclusions.',
      },
      {
        question: 'Do you support systems you did not install?',
        answer:
          'We can inspect them first. If the system is serviceable, we will quote the maintenance. If it is not, we will explain why before you commit.',
      },
      {
        question: 'Do you provide remote support?',
        answer:
          'Where the issue can be handled remotely and the site allows it, yes. Network, CCTV and hardware issues that need a physical check are handled on site.',
      },
      {
        question: 'How quickly can you attend a site?',
        answer:
          'It depends on the location, the day and the agreement. We confirm the support terms in writing rather than promise a time we cannot keep.',
      },
      {
        question: 'Do you maintain CCTV and networks together?',
        answer:
          'Yes. CCTV, network and computer systems often fail together, so one maintenance scope for the site is usually simpler than three separate vendors.',
      },
      {
        question: 'How are AMC charges calculated?',
        answer:
          'The annual figure depends on the number of assets, the mix of CCTV, network and computers, the number of scheduled visits and the response time you need. We list the assets and the checks first, then quote against that list. A per-device figure without the asset list is not comparable.',
      },
      {
        question: 'Do you offer AMC for CCTV only?',
        answer:
          'Yes, where the site only needs the cameras and recorder covered. We inspect the system first, record what is serviceable, and state plainly what we will not cover, such as a recorder that is already failing.',
      },
      {
        question: 'Is AMC cheaper than paying per visit?',
        answer:
          'It depends on how often the site needs attention. A site with cameras, a network and several computers usually spends less on a planned AMC than on repeated call-outs, because the preventive checks catch the small failures first. We will say so if a site does not need the plan.',
      },
    ],
    related: [
      { label: 'CCTV installation', href: '/cctv-installation-raiganj/' },
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'Contact ITMAITY', href: '/contact/' },
    ],
  },
  {
    slug: 'field-projects',
    title: 'CCTV and Network Field Deployments in India | ITMAITY',
    description:
      'Selected CCTV, networking and office setup deployments by ITMAITY, including the Swiggy Instamart office setup and sites across India.',
    eyebrow: 'Field deployments',
    h1: 'Field deployments across India.',
    intro:
      'ITMAITY installs CCTV, networks and office systems beyond a single shop. This page records the field work we can describe publicly: the site type, the scope and the locations. We add photographs and client-approved details as projects are handed over.',
    answer:
      'ITMAITY handles CCTV, networking and office system deployments beyond a single shop. This page records the field work we can describe publicly: the site type, the scope and the locations. Our published field list includes sites in West Bengal, Bihar, Jharkhand, Uttarakhand, Punjab, Uttar Pradesh and Madhya Pradesh, including the Swiggy Instamart office setup. Each site starts with a survey and ends with a tested handover. The scope can cover office networks, CCTV, cabling, equipment, configuration and testing. For a multi-location rollout, we plan each site, install and test it, and hand over the labels and details the local team needs. We do not publish a client name, photo or result without permission. If you have one office or several locations, send the address, the number of sites and what needs to be installed, and we will confirm what can be handled and provide a written scope.',
    serviceType: 'CCTV, networking and office field deployments',
    sections: [
      {
        heading: 'Swiggy Instamart office setup',
        body: [
          'Featured deployment: office setup for Swiggy Instamart. The work covered the office network and the connected systems needed for the team to work on site.',
          'We describe the scope at the level the client has approved. Details that belong to the client are not published here.',
        ],
      },
      {
        heading: 'Sites across India',
        body: [
          'Our field work has taken us to locations in West Bengal, Bihar, Jharkhand, Uttarakhand, Punjab, Uttar Pradesh and Madhya Pradesh. Each site starts with a survey and ends with a tested handover.',
        ],
        bullets: [
          'Tiljala, Kolkata, West Bengal',
          'North Anandpuri, Patna, Bihar',
          'Danapur, Patna, Bihar',
          'South 24 Parganas, West Bengal',
          'Jawahar Nagar, Mango, Jamshedpur, Jharkhand',
          'Ambagan, Sakchi, Jamshedpur, Jharkhand',
          'Siliguri, Darjeeling, West Bengal',
          'Balurghat, South Dinajpur, West Bengal',
          'Dehradun, Uttarakhand',
          'Bathinda, Punjab',
          'Gorakhpur, Uttar Pradesh',
          'Jabalpur, Madhya Pradesh',
        ],
      },
      {
        heading: 'What a rollout includes',
        body: [
          'A field deployment is not just a box of equipment. We plan the site, confirm the cable routes and equipment, install and test the system, and hand over the labels and details the local team needs.',
        ],
        bullets: [
          'Site survey and scope per location',
          'Equipment, cabling and mounting',
          'Configuration and testing',
          'Handover notes and support contact',
        ],
      },
      {
        heading: 'Talk about a site',
        body: [
          'If you have one office or several locations, send the address, the number of sites and what needs to be installed. We will confirm what can be handled and provide a written scope.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you handle multi-location projects?',
        answer:
          'Yes, subject to the locations and schedule. Each site is surveyed, installed, tested and handed over with its own notes.',
      },
      {
        question: 'Can you work outside West Bengal?',
        answer:
          'Yes. We have worked at sites in Bihar, Jharkhand, Uttarakhand, Punjab, Uttar Pradesh and Madhya Pradesh. Travel and site requirements are agreed in the quote.',
      },
      {
        question: 'Can you share client names and photos?',
        answer:
          'Only where the client has given permission. We do not publish a client name, photograph or result without that approval.',
      },
      {
        question: 'What information do you need for a quote?',
        answer:
          'The site address, the type of site, what needs to be installed, the number of locations and the date you have in mind. A floor plan helps if one is available.',
      },
    ],
    related: [
      { label: 'CCTV installation', href: '/cctv-installation-raiganj/' },
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'Contact ITMAITY', href: '/contact/' },
    ],
  },
];

export const fieldPageBySlug = Object.fromEntries(
  fieldPages.map((page) => [page.slug, page]),
) as Record<string, FieldPage>;
