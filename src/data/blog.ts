export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogLink = {
  label: string;
  href: string;
  note: string;
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  published: string;
  updated?: string;
  readingTime: string;
  intro: string;
  answer?: string;
  takeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  related: {
    links: BlogLink[];
    posts: string[];
  };
};

export const blogHub = {
  title: 'CCTV, Network and Software Guides for Raiganj | ITMAITY',
  description:
    'Practical guides for Raiganj and North Bengal businesses on CCTV, office networks, computer buying, AMC and billing software, without sales talk.',
  eyebrow: 'Guides',
  h1: 'Practical guides for local businesses.',
  intro:
    'These guides answer the questions we hear before a site visit or a software demo. They explain what decides the scope, what to check in a quote and what to ask before you commit. No prices are published, because a real quote needs the site.',
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'cctv-installation-cost-raiganj',
    category: 'CCTV',
    title: 'CCTV Installation Cost in Raiganj: What Decides It | ITMAITY',
    description:
      'What decides CCTV installation cost in Raiganj: camera count and type, recorder and storage, cable routes, site conditions and maintenance, explained.',
    h1: 'CCTV installation cost in Raiganj: what decides the price.',
    eyebrow: 'CCTV guide',
    published: '2026-12-05',
    readingTime: '6 min read',
    intro:
      'The price of a CCTV installation in Raiganj is decided by the number and type of cameras, the recorder and storage, the cable route, the site conditions and whether maintenance is included. There is no honest fixed package without a site survey.',
    answer:
      'The price of a CCTV installation in Raiganj is decided by the number and type of cameras, the recorder and storage, the cable route, the site conditions and whether maintenance is included. There is no honest fixed package without a site survey. The camera count comes from the coverage points: entry, counter, stock or cash area and any blind corridor. Dome and bullet cameras cover the general view; IP cameras give more detail and fit a network setup. The recorder needs enough channels for now and later, and storage is sized from the number of cameras, resolution and retention days. Cable length, drilling, mounting height and power also change the work. Configuration, mobile viewing, channel labels and handover are part of the price, not extras. Maintenance is a separate decision. Compare quotes on the same line items.',
    takeaways: [
      'The camera count and type set the largest part of the cost.',
      'The recorder, storage and cable length matter as much as the cameras.',
      'A written scope is the only way to compare two CCTV quotes.',
      'Maintenance is a separate decision from installation.',
    ],
    sections: [
      {
        heading: 'The number of cameras',
        paragraphs: [
          'The camera count comes from the coverage points, not from a package size. A shop usually needs a view of the entry, the counter and the stock or cash area. An office adds the reception, the server or record room, the corridors and the exits.',
          'A small shop may need two to four cameras. A larger shop, an office with several rooms or a site with outdoor coverage needs a survey and a channel plan. The count should follow the layout, not the other way round.',
        ],
        bullets: [
          'Entry and exit points',
          'Counter, cash box or payment point',
          'Stock room, record room or server room',
          'Corridors and blind spots',
          'Outdoor areas, parking or the gate',
        ],
      },
      {
        heading: 'The camera type and the recorder',
        paragraphs: [
          'Dome and bullet cameras cover the general view. IP cameras give more detail and fit a network-based setup. The type affects the recorder, the cabling and the storage, so it cannot be chosen only by the price of the camera.',
          'The recorder needs enough channels for the cameras you plan now and a little room for later. Storage is sized from the number of cameras, the resolution and the number of days you want to keep. Retention is a decision, not a default.',
        ],
      },
      {
        heading: 'Cable length, routing and site conditions',
        paragraphs: [
          'Cable is a real cost, and the route decides how much of it is needed. A clean run above a false ceiling is different from a run through concrete walls, across a roof or around an outdoor wall. The mounting height and the power point also affect the work.',
          'A quote that lists only cameras and a recorder is not a complete quote. Ask for the cable route, the mounting work, the power arrangement and the recorder location.',
        ],
        bullets: [
          'Length and type of cable run',
          'Drilling, conduit and trunking',
          'Indoor or outdoor mounting',
          'Power points and recorder ventilation',
          'Access to ceilings, shafts or roofs',
        ],
      },
      {
        heading: 'Installation, configuration and handover',
        paragraphs: [
          'Installation is not only fixing the camera to the wall. The recorder has to be configured, the recording checked, the mobile view set up and the channels labelled. At handover, someone from the site should be able to check a live view, play back a recording and export a clip.',
          'A cheap installation that is not configured or labelled costs more later, because every support call starts from zero. The handover is part of the price, not a favour after it.',
        ],
      },
      {
        heading: 'Maintenance and AMC',
        paragraphs: [
          'A CCTV system needs cleaning, checking and storage management. Lenses collect dust, cables move, storage fills and recordings fail quietly. Maintenance can be a visit schedule, an AMC or a call-out arrangement.',
          'Keep maintenance separate when you compare quotes. A low installation price with no maintenance plan is not the same as a slightly higher price with two checks a year and a named support route.',
        ],
      },
      {
        heading: 'How to compare two CCTV quotes',
        paragraphs: [
          'Put the two quotes side by side and compare the same lines: camera count and type, recorder channels, storage size, cable length, mounting work, configuration, mobile viewing, handover and maintenance. If one quote does not list a line, ask whether it is included or excluded.',
          'The lowest total is not always the lowest cost. A quote that leaves out cabling or configuration will grow after the work starts. A quote that lists the scope lets you compare like with like.',
        ],
      },
      {
        heading: 'What we need to quote a site',
        paragraphs: [
          'Send the site address, the type of site, the areas you want covered, the number of days of recording you need and whether you want mobile viewing. A floor plan or a few photos of the entry, counter and cable routes helps before the visit.',
          'We survey the site, agree the camera positions and recording, and send a written scope. The quote follows the scope, so there is no surprise line after the installation starts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there a fixed CCTV package price?',
        answer:
          'No honest fixed package fits every shop or office. The camera count, recorder, storage, cable route and site conditions change the scope. We quote after a survey.',
      },
      {
        question: 'Does a higher-resolution camera always cost more?',
        answer:
          'It can change the recorder and storage requirement, so the total may rise even if the camera price looks similar. The retention days and the number of cameras decide the storage.',
      },
      {
        question: 'Can I add cameras later?',
        answer:
          'Usually, if the recorder has spare channels and the cabling can be extended. Planning for spare capacity at the start is cheaper than replacing the recorder later.',
      },
      {
        question: 'Is installation included in the camera price?',
        answer:
          'Ask for the line items. A complete quote separates equipment, cabling, mounting, configuration and handover, so you can see what is included.',
      },
    ],
    related: {
      links: [
        {
          label: 'CCTV installation in Raiganj',
          href: '/cctv-installation-raiganj/',
          note: 'The site survey, camera planning, installation and handover process.',
        },
        {
          label: 'On-site support and AMC',
          href: '/it-support-amc-raiganj/',
          note: 'What a maintenance scope can cover after installation.',
        },
        {
          label: 'How many CCTV cameras a shop or office needs',
          href: '/blog/how-many-cctv-cameras-shop-office/',
          note: 'A coverage-first way to plan the camera count.',
        },
        {
          label: 'Talk to ITMAITY',
          href: '/contact/',
          note: 'Send the site details and ask for a written scope.',
        },
      ],
      posts: ['how-many-cctv-cameras-shop-office', 'amc-cctv-office-networks'],
    },
  },
  {
    slug: 'how-many-cctv-cameras-shop-office',
    category: 'CCTV',
    title: 'How Many CCTV Cameras a Shop or Office Needs | ITMAITY',
    description:
      'How many CCTV cameras a shop or office needs: start with coverage points, then plan camera type, recorder channels and storage for the site.',
    h1: 'How many CCTV cameras a shop or office needs.',
    eyebrow: 'CCTV guide',
    published: '2026-12-05',
    readingTime: '5 min read',
    intro:
      'Start with the coverage points, not a camera count. Mark the entry, exit, counter, cash or stock area and any blind corridor. A small shop often needs two to four cameras, while a larger office needs a survey and a channel plan.',
    takeaways: [
      'Coverage points decide the count, not a standard package.',
      'A small shop often starts with two to four cameras.',
      'A larger office needs a room-by-room plan.',
      'Leave spare channels and storage for later additions.',
    ],
    sections: [
      {
        heading: 'Map the coverage points first',
        paragraphs: [
          'Walk the site and mark what needs a view: who enters, where the money is handled, where stock or records are kept and where a person could stand out of sight. Each point is a coverage decision, not a camera decision yet.',
          'One camera can sometimes cover two points, such as the entry and the counter, if the angle and the light allow it. A survey decides that. A camera count chosen on the phone usually misses the counter or the stock room.',
        ],
        bullets: [
          'Main entry and exit',
          'Counter or payment point',
          'Cash box, safe or billing desk',
          'Stock room, record room or server room',
          'Corridors, stairs and blind spots',
          'Gate, parking or outdoor storage',
        ],
      },
      {
        heading: 'A small shop: a practical starting point',
        paragraphs: [
          'For a small shop, the first plan is usually the entry, the counter and the stock or cash area. That often lands at two to four cameras, depending on the layout and whether the entry and counter can share a view.',
          'If the shop has two floors, a separate stock room or an outdoor store, the count changes. The right number is the one that covers the points you care about, not the number in a package.',
        ],
      },
      {
        heading: 'An office: more rooms, more decisions',
        paragraphs: [
          'An office plan starts at the reception, the server or record room and the exits. Corridors and the area around the cash or accounts desk may need coverage too. Meeting rooms and washrooms need a privacy decision before any camera is placed.',
          'The camera count follows the room plan. Two offices with the same floor area can need different counts because the walls, the furniture and the sensitive areas are different.',
        ],
      },
      {
        heading: 'What changes the count',
        paragraphs: [
          'The layout is the main factor, but not the only one. The lighting, the mounting height, the lens angle and the resolution decide whether one camera can cover a wide area or needs help. The retention days affect storage more than the count.',
          'Privacy matters as well. A camera should not look into a washroom, a changing area or a neighbour property. The placement has to be legal and sensible, not only wide.',
        ],
        bullets: [
          'Room size and wall positions',
          'Indoor and outdoor lighting',
          'Mounting height and lens angle',
          'Resolution and detail needed',
          'Recording retention days',
          'Privacy and legal limits',
        ],
      },
      {
        heading: 'Camera types by position',
        paragraphs: [
          'Dome cameras suit indoor ceilings and general coverage. Bullet cameras suit outdoor walls and a longer view. IP cameras suit a network-based setup where more detail or a different recording arrangement is needed.',
          'The type should follow the position. A camera chosen only by the price may not fit the light, the height or the cable route at that point.',
        ],
      },
      {
        heading: 'Plan for spare capacity',
        paragraphs: [
          'A recorder with spare channels and a little extra storage makes a later addition simpler. If the first installation fills every channel, the next camera may need a new recorder.',
          'The cable route matters too. A spare cable to a likely future point is cheaper than opening the wall again. Ask the installer to plan for the cameras you may add, not only the cameras you can afford today.',
        ],
      },
      {
        heading: 'Next step',
        paragraphs: [
          'Send a floor plan or a few photos of the entry, counter and stock area. We will map the coverage points, recommend a camera plan and quote the installation in writing.',
          'If you are still comparing the budget, read the cost guide next. It explains which parts of the installation decide the price.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can one camera cover a whole shop?',
        answer:
          'Sometimes a wide view covers the main floor, but it usually misses the counter detail or the stock area. A second camera is often needed for the point that matters most.',
      },
      {
        question: 'Do I need a camera in the stock room?',
        answer:
          'If the stock room holds valuable or controlled items, a camera at the entry or inside the room is a common choice. The placement should respect privacy and the layout.',
      },
      {
        question: 'How much storage do I need?',
        answer:
          'Storage depends on the number of cameras, the resolution and the number of days you want to keep. The retention decision comes before the recorder purchase.',
      },
      {
        question: 'Can I install the cameras myself?',
        answer:
          'A simple indoor camera can be self-installed, but cabling, recorder configuration, mobile viewing and recording checks are where most problems appear. A professional handover saves support time.',
      },
    ],
    related: {
      links: [
        {
          label: 'CCTV installation in Raiganj',
          href: '/cctv-installation-raiganj/',
          note: 'Camera planning, cabling, recording and handover.',
        },
        {
          label: 'CCTV installation cost in Raiganj',
          href: '/blog/cctv-installation-cost-raiganj/',
          note: 'What decides the price of a CCTV installation.',
        },
        {
          label: 'CCTV and network maintenance',
          href: '/it-support-amc-raiganj/',
          note: 'The checks that keep a system recording after installation.',
        },
        {
          label: 'Ask for a site survey',
          href: '/contact/',
          note: 'Send the layout and the coverage points you have in mind.',
        },
      ],
      posts: ['cctv-installation-cost-raiganj', 'amc-cctv-office-networks'],
    },
  },
  {
    slug: 'lan-cabling-wifi-small-office-north-bengal',
    category: 'Networking',
    title: 'LAN and Wi-Fi for a Small Office in North Bengal | ITMAITY',
    description:
      'Plan LAN cabling and Wi-Fi for a small office in North Bengal: desk count, cable routes, switch and router choice, access point placement and testing.',
    h1: 'LAN cabling and Wi-Fi for a small office in North Bengal.',
    eyebrow: 'Networking guide',
    published: '2026-12-05',
    readingTime: '6 min read',
    intro:
      'Plan the data points, cable routes, switch location and Wi-Fi coverage before buying equipment. In a small North Bengal office, the building and the way the team works decide the design more than the brand of the router.',
    takeaways: [
      'Count desks, devices and walls before choosing equipment.',
      'Cable routes and building constraints decide the design.',
      'Wi-Fi access points need placement, not just power.',
      'Test and label every run before handover.',
    ],
    sections: [
      {
        heading: 'Start with the desks and devices',
        paragraphs: [
          'List the desks that need a wired connection and the devices that will use Wi-Fi. A desktop, a printer, a billing counter and a CCTV recorder may be better on cable. A phone, a tablet and a laptop can use Wi-Fi.',
          'The list should include the devices you plan to add in the next year. A network that is full on day one is a network you will change again soon.',
        ],
        bullets: [
          'Desks and fixed computers',
          'Printers, scanners and billing counters',
          'CCTV recorders and access points',
          'Phones, tablets and visitor devices',
          'Servers, NAS or shared storage',
        ],
      },
      {
        heading: 'Check the building',
        paragraphs: [
          'The building decides the cable route. Walls, floors, false ceilings, conduits and the distance between the switch and the desk all change the work. A route that looks short on a floor plan can be long around a concrete wall.',
          'Older buildings may need conduit, trunking or a new route. The survey should find the route before the quote, not during the installation.',
        ],
      },
      {
        heading: 'Plan the cabling',
        paragraphs: [
          'Each fixed device needs a data point, and each point needs a cable run to the switch. The cable category is chosen for the run length and the equipment, and every run should be tested after termination.',
          'Label both ends of every cable. A labelled patch panel and wall point turn a future fault into a quick check instead of a search through the ceiling.',
        ],
        bullets: [
          'One data point per fixed device, plus a spare where useful',
          'Cable route agreed before installation',
          'Patch panel and switch location with power and ventilation',
          'Labels at the wall point and the patch panel',
          'A test record for every run',
        ],
      },
      {
        heading: 'Choose the switch and router',
        paragraphs: [
          'The switch needs enough ports for the data points and the access points, with a little room to grow. Power over Ethernet helps where access points or cameras use it. The router or firewall handles the internet handoff and the basic network rules.',
          'The brand is less important than the port count, the power budget and the configuration. A switch that is too small or an access point without power is a problem that shows up after the installation.',
        ],
      },
      {
        heading: 'Place the Wi-Fi access points',
        paragraphs: [
          'Wi-Fi coverage is not a single box in a corner. Access points are placed after checking the walls, the furniture and the areas where people actually work. The test happens at the desks, not only next to the access point.',
          'A small office may need one access point; a larger or multi-floor office may need more. The count follows the coverage test, not the package.',
        ],
      },
      {
        heading: 'Test, label and document',
        paragraphs: [
          'A network is not finished when the cable is pulled. Test the runs, check the link speeds, confirm the Wi-Fi coverage and walk through the setup with the person who will manage it.',
          'The handover should include the port labels, the device details, the access point locations and the support route. A simple document saves hours when the network changes.',
        ],
      },
      {
        heading: 'What to ask an installer',
        paragraphs: [
          'Ask for a site survey, a written scope, the cable route, the number of data points, the switch and access point plan, the testing method and the handover document. Ask what happens if a run fails the test.',
          'A quote that lists only boxes and labour is not a network plan. The scope should make the result testable.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does LAN cabling take for an office?',
        answer:
          'It depends on the number of points, the building and the cable routes. A small office can be a short job; a multi-floor office needs a survey and a scheduled plan.',
      },
      {
        question: 'Can we keep working during the installation?',
        answer:
          'New cabling and new equipment can usually be installed alongside the existing setup. Where a change affects live work, the window is agreed before starting.',
      },
      {
        question: 'Do we need Wi-Fi 6?',
        answer:
          'The wireless standard should match the devices and the density. A small office with older devices may not benefit from the newest standard. The survey decides.',
      },
      {
        question: 'Can one access point cover the office?',
        answer:
          'Sometimes, if the office is open and small. Walls, furniture and the number of users change the answer. Test at the desks before assuming one is enough.',
      },
      {
        question: 'Do you support the network after installation?',
        answer:
          'Yes, under an agreed support or AMC scope. The handover document and the support route are part of the installation.',
      },
    ],
    related: {
      links: [
        {
          label: 'LAN and network installation in Raiganj',
          href: '/network-installation-raiganj/',
          note: 'Survey, cabling, switching, Wi-Fi and testing.',
        },
        {
          label: 'IT services in Siliguri',
          href: '/locations/siliguri/',
          note: 'Field work in Siliguri by arrangement.',
        },
        {
          label: 'IT services in Balurghat',
          href: '/locations/balurghat/',
          note: 'Field work in Balurghat by arrangement.',
        },
        {
          label: 'On-site support and AMC',
          href: '/it-support-amc-raiganj/',
          note: 'The checks that keep the network usable after handover.',
        },
        {
          label: 'Ask for a network survey',
          href: '/contact/',
          note: 'Send the desk count, the building type and the areas that need Wi-Fi.',
        },
      ],
      posts: ['amc-cctv-office-networks'],
    },
  },
  {
    slug: 'computer-shop-or-online-order',
    category: 'Hardware',
    title: 'Computer Shop or Online Order: What to Check | ITMAITY',
    description:
      'Computer shop or online order: check the configuration, warranty, local service and setup before buying a desktop or laptop for business use.',
    h1: 'Computer shop or online order: what to check before buying.',
    eyebrow: 'Hardware guide',
    published: '2026-12-05',
    readingTime: '5 min read',
    intro:
      'Buy on configuration, warranty and support, not just the lowest price. Check the processor generation, memory, storage, warranty type and who will service the machine locally. A business machine is a multi-year decision, so the invoice is not the whole cost.',
    takeaways: [
      'Define the work before the specification.',
      'Check the processor generation, memory and storage.',
      'Warranty type and local service matter.',
      'Ask what is configured before delivery.',
    ],
    sections: [
      {
        heading: 'Define the work first',
        paragraphs: [
          'A billing counter, a design desk and a field laptop have different requirements. The software the machine will run is the first question, because it decides the operating system, the memory and the graphics.',
          'Write the work down: the programs, the number of browser tabs, the printing, the files and whether the machine travels. A specification built from the work is easier to compare than a list of model names.',
        ],
      },
      {
        heading: 'The specification checklist',
        paragraphs: [
          'The processor generation, the memory and the storage matter more than a vague label such as fast or business. A current-generation processor with enough memory and a solid-state drive usually serves a business machine better than an older processor with a larger hard disk.',
          'Check the ports and the display as well. A desktop needs the right video output for the monitor, and a laptop needs the ports the team actually uses.',
        ],
        bullets: [
          'Processor family and generation',
          'Memory size and whether it can be upgraded',
          'Solid-state drive size and a second drive slot',
          'Display size and resolution',
          'USB, network and video ports',
          'Battery life for a laptop',
          'Operating system and warranty',
        ],
      },
      {
        heading: 'Warranty and service',
        paragraphs: [
          'Ask whether the warranty is on-site or carry-in, how long it runs and who handles the claim. A business machine that has to leave the office for a month is a business interruption, even if the repair is free.',
          'Keep the invoice and the serial number. The warranty claim usually needs them, and an asset list makes support easier when several machines are in use.',
        ],
      },
      {
        heading: 'What is configured before delivery',
        paragraphs: [
          'A new machine is not ready just because it switches on. The operating system, user accounts, drivers, printer and network connection may need setup. Ask whether the seller will configure it and test it before handover.',
          'For an office order, ask for the machine labels and a serial number list. That list becomes the support record for the machines.',
        ],
      },
      {
        heading: 'Buying from a local shop',
        paragraphs: [
          'A local shop lets you see the machine, ask about the configuration and get help when something fails. The advantage is not only the price; it is the route to service and the person who knows the setup.',
          'Ask what happens if the machine fails in the first month and who handles the warranty. A local shop that disappears after the sale is no better than an online listing.',
        ],
      },
      {
        heading: 'Buying online',
        paragraphs: [
          'Online buying can work well when you know the exact model and can configure it yourself. Compare the model number, the warranty, the return window and the seller, not only the headline price.',
          'Check whether the listing is the same configuration as the one you compared. A lower price often hides a smaller memory, an older processor or a shorter warranty.',
        ],
      },
      {
        heading: 'A simple decision rule',
        paragraphs: [
          'If the machine is for daily business work and needs setup, local service and a named support route, a local supplier is usually easier. If it is a known model, you can configure it and the warranty is direct, an online order can be fine.',
          'Either way, write the specification and the support expectation before you pay. The invoice should match the machine you thought you were buying.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a local shop always more expensive?',
        answer:
          'Not necessarily. Compare the configured price, the warranty and the support route. A lower online price can leave out setup, a longer warranty or local service.',
      },
      {
        question: 'What warranty should I ask for?',
        answer:
          'Ask for the duration, the type (on-site or carry-in) and who handles the claim. For a business machine, a faster repair route can matter more than a longer basic warranty.',
      },
      {
        question: 'Can I upgrade the memory and storage later?',
        answer:
          'It depends on the model. Ask whether the memory and storage are accessible and whether an upgrade affects the warranty. A machine with room to grow lasts longer.',
      },
      {
        question: 'Do I need a graphics card?',
        answer:
          'Only if the work needs one. Billing, office and browser work usually do not. Design, video and some engineering software do. The software decides.',
      },
      {
        question: 'Can ITMAITY configure a machine bought elsewhere?',
        answer:
          'Yes, within an agreed scope. We can set up the operating system, accounts, drivers, printer and network connection, and add the machine to the support list.',
      },
    ],
    related: {
      links: [
        {
          label: 'Computer hardware in Raiganj',
          href: '/computer-hardware-raiganj/',
          note: 'Desktops, laptops, printers and networking hardware, configured before delivery.',
        },
        {
          label: 'On-site support and AMC',
          href: '/it-support-amc-raiganj/',
          note: 'Support for the machines after they are in use.',
        },
        {
          label: 'Talk to ITMAITY',
          href: '/contact/',
          note: 'Send the work the machine has to do and ask for a written quote.',
        },
      ],
      posts: ['billing-software-raiganj-shop'],
    },
  },
  {
    slug: 'amc-cctv-office-networks',
    category: 'Support',
    title: 'AMC for CCTV and Office Networks: What to Cover | ITMAITY',
    description:
      'What an AMC for CCTV and office networks should cover: asset list, preventive checks, remote support, parts, reporting and the questions to ask.',
    h1: 'AMC for CCTV and office networks: what should be covered.',
    eyebrow: 'Support guide',
    published: '2026-12-05',
    readingTime: '6 min read',
    intro:
      'A useful AMC names the systems covered, the checks, the visit frequency, what is handled remotely and what is chargeable. A vague full maintenance contract is not a scope, and it usually hides the exclusions that matter. Ask for the asset list and the report before you sign.',
    takeaways: [
      'An AMC needs an asset list, not a vague promise.',
      'Separate preventive visits, remote support and chargeable parts.',
      'Ask for a report after each visit.',
      'Response terms should be written, not implied.',
    ],
    sections: [
      {
        heading: 'Start with the asset list',
        paragraphs: [
          'An AMC should list what it covers: the cameras, the recorder, the storage, the switches, the router, the access points, the computers and the printers. A contract that says the whole office is covered without a list is open to interpretation.',
          'The list should include the location and the model where possible. When something fails, the first question is whether it is in the scope.',
        ],
        bullets: [
          'CCTV cameras, recorder and storage',
          'Switches, router and access points',
          'Computers, printers and peripherals',
          'Cabling and patch panels',
          'Software or licenses, if included',
        ],
      },
      {
        heading: 'Preventive checks',
        paragraphs: [
          'Waiting for something to fail is not maintenance. A preventive visit checks the things that fail quietly: camera image and focus, recording, storage space, cabling, dust, loose connections, Wi-Fi coverage and the health of the machines.',
          'The check list should be agreed before the contract starts. A visit without a list becomes a quick look around.',
        ],
      },
      {
        heading: 'Remote support and on-site visits',
        paragraphs: [
          'Some issues can be handled remotely: a configuration change, a password reset, a software setting or a check on the recorder. Others need a physical visit: a loose cable, a failed camera, a power problem or a network point that stopped working.',
          'The contract should state what is remote, what is on-site, how many visits are included and what happens when the visits run out.',
        ],
      },
      {
        heading: 'Parts, replacements and exclusions',
        paragraphs: [
          'Consumables, failed hardware, cabling changes and software licenses are usually separate from the maintenance labour. The contract should say which parts are included and which are quoted when needed.',
          'An exclusion is not a problem if it is written down. It becomes a problem when it appears after a failure.',
        ],
      },
      {
        heading: 'Response and escalation',
        paragraphs: [
          'A response time is only useful if the staffing can meet it. The contract should state the contact route, the working hours, the priority levels and the escalation path. A promise of a response time without a named route is not a service level.',
          'For a shop or clinic, the priority is usually the billing counter, the network or the recording. The contract should reflect what the business cannot run without.',
        ],
      },
      {
        heading: 'Reporting',
        paragraphs: [
          'After a preventive visit, ask for a short report: what was checked, what was fixed and what needs attention. The report is the record that makes the next visit useful.',
          'Without a report, the maintenance history lives in someone memory. That is not a handover.',
        ],
      },
      {
        heading: 'Questions to ask before signing',
        paragraphs: [
          'Ask for the asset list, the check list, the visit count, the remote scope, the parts policy, the response terms, the report format and the exit terms. Ask what happens if a system is added or removed during the year.',
          'A clear AMC is a short document with specific lines. A long document with no asset list is not clearer; it is just longer.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is included in an AMC?',
        answer:
          'The agreement should list the systems covered, the checks, the number of visits, what is handled remotely and what is charged separately. We do not sell a vague AMC and then add exclusions.',
      },
      {
        question: 'Do you support systems you did not install?',
        answer:
          'We can inspect them first. If the system is serviceable, we quote the maintenance. If it is not, we explain why before you commit.',
      },
      {
        question: 'Is remote support enough?',
        answer:
          'It depends on the issue. Configuration and software problems can often be handled remotely. Cabling, power and failed hardware need a visit.',
      },
      {
        question: 'How often should a CCTV system be checked?',
        answer:
          'The schedule depends on the site, the dust, the number of cameras and the criticality. The contract should state the visits rather than leave it to a default.',
      },
      {
        question: 'Can one AMC cover CCTV and the office network?',
        answer:
          'Yes, where the systems are in the same site. One scope for the site is usually simpler than three separate vendors.',
      },
    ],
    related: {
      links: [
        {
          label: 'On-site support and AMC in Raiganj',
          href: '/it-support-amc-raiganj/',
          note: 'How ITMAITY scopes maintenance for the systems it installs.',
        },
        {
          label: 'CCTV installation in Raiganj',
          href: '/cctv-installation-raiganj/',
          note: 'The installation and handover that comes before maintenance.',
        },
        {
          label: 'Network installation in Raiganj',
          href: '/network-installation-raiganj/',
          note: 'Cabling, switching, Wi-Fi and testing for the office.',
        },
        {
          label: 'Talk to ITMAITY',
          href: '/contact/',
          note: 'Send the system list and ask for a maintenance scope.',
        },
      ],
      posts: ['cctv-installation-cost-raiganj', 'lan-cabling-wifi-small-office-north-bengal'],
    },
  },
  {
    slug: 'billing-software-raiganj-shop',
    category: 'Software',
    title: 'Billing Software for a Raiganj Shop: What to Check | ITMAITY',
    description:
      'Billing software for a Raiganj shop: check GST invoices, barcode billing, stock, dues, WhatsApp receipts, data export and local setup support.',
    h1: 'Billing software for a Raiganj shop: what to check before you buy.',
    eyebrow: 'Software guide',
    published: '2026-12-05',
    readingTime: '7 min read',
    intro:
      'Check the GST invoice format, barcode billing, stock and dues, WhatsApp receipts, data export and local support. The software should match how your counter actually bills, not force the counter to change for the software. Run a demo with your own items before you pay.',
    takeaways: [
      'Match the software to the counter, not the other way round.',
      'Check GST invoices, barcode billing, stock and dues.',
      'Ask how data can be exported and who supports the setup.',
      'Run a demo with your own items before you pay.',
    ],
    sections: [
      {
        heading: 'Start with how the counter bills',
        paragraphs: [
          'A billing counter has a rhythm: a walk-in sale, a credit customer, a part payment, a return, a delivery note. The software should follow that rhythm without a second register.',
          'Write down the common transactions and the exceptions before the demo. The exceptions are where most billing software disappoints: a return against an old invoice, a part payment, a rate change or a delivery without a full payment.',
        ],
      },
      {
        heading: 'GST and the invoice format',
        paragraphs: [
          'Check that the invoice carries your GSTIN, the buyer details, HSN or SAC codes, the tax rate and the CGST and SGST split. The print should use your letterhead and signature if that is how you bill.',
          'Your accountant should confirm the tax treatment for what you sell. The software can support the format, but the tax decision is not a software decision.',
        ],
      },
      {
        heading: 'Barcode and counter speed',
        paragraphs: [
          'At the counter, speed matters. A barcode scan or a quick item search should bring the rate and tax without leaving the billing screen. Quantity, discount, round off and part payment should sit on the same screen.',
          'Test the speed with a queue in mind, not with one item. Ask how many items a normal bill has and whether the software keeps up at the busiest hour.',
        ],
      },
      {
        heading: 'Stock, dues and the customer ledger',
        paragraphs: [
          'Stock should move when the bill is saved, and a low stock alert should tell you what to reorder. If the stock count is maintained in a separate register, the software is only doing half the job.',
          'For credit customers, the dues list and the customer ledger matter more than a dashboard. A part payment should update the same invoice, not create a new note.',
        ],
      },
      {
        heading: 'Receipts and reports',
        paragraphs: [
          'A WhatsApp receipt saves printing and retyping. Check how the receipt is sent, what the customer sees and whether the tax break-up is included.',
          'The reports should answer the owner questions: sales, profit, top items, slow items, dues and stock. Excel export is useful when the accountant or the owner wants to work outside the software.',
        ],
      },
      {
        heading: 'Users, roles and data ownership',
        paragraphs: [
          'Each person who bills should have a login, and the role should decide what they can see and change. A shared admin password is a risk, not a convenience.',
          'Ask where the data lives, how it is backed up and how it can be exported. If you stop using the software, the customer and item data should still be yours.',
        ],
      },
      {
        heading: 'Setup and local support',
        paragraphs: [
          'A billing system needs the item list, the tax rates, the users and the counter hardware. Ask who imports the items, who trains the staff and who answers when the printer or the network fails during billing.',
          'Local support matters when the counter is open. A support email that replies the next day is not the same as a named contact who can help during the day.',
        ],
      },
      {
        heading: 'A demo checklist',
        paragraphs: [
          'Take ten real items, one credit sale, one part payment and one return to the demo. Ask the seller to bill them while you watch. Then ask how the stock, the ledger and the report change.',
          'A demo with sample data can hide the awkward cases. A demo with your own items shows whether the software fits the counter.',
        ],
        bullets: [
          'Ten real items with tax rates',
          'One credit sale and one part payment',
          'One return against an old invoice',
          'One bill with a discount and round off',
          'One WhatsApp receipt',
          'One stock and dues report',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is cloud billing safe for a shop?',
        answer:
          'Cloud billing can be safe when access, roles, backup and the connection are set up properly. Ask where the data is stored, who can export it and what happens when the internet is down.',
      },
      {
        question: 'Can I use billing software on a tablet?',
        answer:
          'Many cloud billing apps run in a browser on a tablet. Check the counter workflow, the barcode scanner and the receipt printing before committing.',
      },
      {
        question: 'Can it handle more than one counter?',
        answer:
          'A multi-counter shop needs one set of books, separate logins and a role for each person. Confirm the user and counter limits in the written quote.',
      },
      {
        question: 'What happens to my data if I stop using the software?',
        answer:
          'Ask for the export format before you start. Customer, item and invoice data should be exportable, and the answer should be in the agreement, not only in a sales call.',
      },
      {
        question: 'Should I choose a product or custom software?',
        answer:
          'A product is usually the smaller decision when the workflow fits. Custom software is for a workflow the product cannot handle. Compare the fit before the price.',
      },
    ],
    related: {
      links: [
        {
          label: 'Billing software in Raiganj',
          href: '/products/billing-software/',
          note: 'The ITMAITY billing product for GST invoices, POS, stock and dues.',
        },
        {
          label: 'HRACFI Billing case study',
          href: '/case-studies/hracfi-billing/',
          note: 'A live cloud billing and GST accounting system.',
        },
        {
          label: 'Software development in Raiganj',
          href: '/services/software-development/',
          note: 'Custom software when a product does not fit the workflow.',
        },
        {
          label: 'Ask for a billing demo',
          href: '/contact/',
          note: 'Send a few real items and the counter flow you use.',
        },
      ],
      posts: ['computer-shop-or-online-order'],
    },
  },
];

export const postBySlug = Object.fromEntries(
  blogPosts.map((post) => [post.slug, post]),
) as Record<string, BlogPost>;
