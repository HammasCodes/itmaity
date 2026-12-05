// Source of truth for ITMAITY site copy.
// Transcribed from the live-site content audit (itmaity-website-content.md).
// Numbers, prices and names are the agency's own published figures, not invented.

export const brand = {
  name: 'ITMAITY',
  tagline: 'Software, digital and systems, engineered for growth.',
  legalAddress: 'Opposite of GST Office, Chandar, Raiganj, Uttar Dinajpur, West Bengal - 733134',
  emails: ['support@itmaity.com', 'infoitmaity@gmail.com'],
  phones: ['+91-99072-27112', '+91-87590-27112'],
  whatsapp: 'https://wa.me/918759027112?text=Hi%2C%20I%27m%20interested%20in%20your%20services.',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/itmaity' },
    { label: 'Instagram', href: 'https://www.instagram.com/itmaity/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/itmaity1' },
    { label: 'YouTube', href: 'https://www.youtube.com/@ITMAITY' },
    { label: 'X', href: 'https://x.com/MaityIt2000' },
  ],
};

export const nav = [
  { label: 'Case studies', href: '/case-studies/' },
  { label: 'CCTV', href: '/cctv-installation-raiganj/' },
  { label: 'Networking', href: '/network-installation-raiganj/' },
  { label: 'Hardware', href: '/computer-hardware-raiganj/' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'CCTV · Networking · Hardware',
  lines: ['CCTV and IT hardware', 'in Raiganj.'],
  sub: [
    'CCTV, LAN, Wi-Fi and computer hardware for',
    'businesses in Raiganj and North Bengal, with',
    'field deployments across India.',
  ],
  ctaPrimary: { label: 'Request a Quote', href: '#contact' },
  ctaSecondary: { label: 'See Field Work', href: '/field-projects/' },
};

export const fieldServices = [
  {
    index: '01',
    title: 'CCTV installation and maintenance',
    description:
      'Dome, bullet and IP camera systems, recording, mobile viewing and maintenance for shops, offices and homes.',
    href: '/cctv-installation-raiganj/',
  },
  {
    index: '02',
    title: 'LAN, Wi-Fi and structured cabling',
    description:
      'Office networks, routers, switches, Wi-Fi and structured cabling, installed and documented for reliable daily work.',
    href: '/network-installation-raiganj/',
  },
  {
    index: '03',
    title: 'Computer hardware supply',
    description:
      'Desktops, laptops, printers, scanners and networking hardware, supplied, configured and supported by our team.',
    href: '/computer-hardware-raiganj/',
  },
  {
    index: '04',
    title: 'On-site support and maintenance',
    description:
      'Preventive maintenance, on-site support and annual maintenance for the systems we install.',
    href: '/it-support-amc-raiganj/',
  },
];

export const heroStats = [
  { value: '120+', label: 'Projects delivered' },
  { value: '50+', label: 'Happy clients' },
  { value: '8+', label: 'Years experience' },
  { value: '24/7', label: 'Technical support' },
];

export const liveMetrics = [
  { value: '98.8%', label: 'Performance score' },
  { value: '99.99%', label: 'Uptime' },
];

export const capabilities = [
  {
    index: '01',
    title: 'Web Development',
    description: 'High-performance websites, portals and web applications.',
    tags: ['React', 'Node', 'PHP'],
  },
  {
    index: '02',
    title: 'Mobile Apps',
    description: 'Android and iOS applications built for real-world scale.',
    tags: ['React Native', 'Android'],
  },
  {
    index: '03',
    title: 'ERP & CRM',
    description: 'Custom business systems, dashboards and automation.',
    tags: ['ERP', 'CRM', 'POS'],
  },
  {
    index: '04',
    title: 'AI Solutions',
    description: 'Intelligent automation, AI assistants and data systems.',
    tags: ['AI', 'ML', 'Automation'],
  },
  {
    index: '05',
    title: 'Cloud & DevOps',
    description: 'Deployment, infrastructure, monitoring and scaling.',
    tags: ['AWS', 'Docker', 'CI/CD'],
  },
  {
    index: '06',
    title: 'Cyber Security',
    description: 'Secure applications, infrastructure and data.',
    tags: ['Security', 'SSL', 'Hardening'],
  },
  {
    index: '07',
    title: 'Server & Network',
    description: 'Server setup, networking, hosting and maintenance.',
    tags: ['Linux', 'VPS', 'Networking'],
  },
  {
    index: '08',
    title: 'Automation',
    description: 'Workflow automation that saves time and reduces cost.',
    tags: ['API', 'Bots', 'Workflows'],
  },
];

export type PortfolioProject = {
  name: string;
  slug: string;
  url: string;
  category: string;
  type: string;
  description: string;
};

export const portfolioWeb: PortfolioProject[] = [
  { name: 'BCD Medicare', slug: 'bcd-medicare', url: 'https://bcdmedicare.com/', category: 'Healthcare', type: 'Website', description: 'Comprehensive medical diagnostics and patient healthcare portal.' },
  { name: 'Dr. Rajdeep Baby Care', slug: 'dr-rajdeep-baby-care', url: 'https://drrajdeepbabycare.com/', category: 'Pediatrics', type: 'Website', description: 'Specialized pediatric consultation and newborn healthcare services.' },
  { name: 'Dr. Abhishek Bhaumik', slug: 'dr-abhishek-bhaumik', url: 'https://drabhishekbhaumik.com/', category: 'Medical Specialist', type: 'Website', description: 'Specialist doctor portfolio, consultation booking and clinical profile.' },
  { name: 'The Health Care', slug: 'the-health-care', url: 'https://thehealthcare.in/', category: 'Healthcare', type: 'Website', description: 'Healthcare portal delivering trusted wellness and clinical solutions.' },
  { name: 'TruCare Diagnostic Lab', slug: 'trucare-diagnostic', url: 'https://lab.trucarediagnostic.in/', category: 'Clinical Portal', type: 'Web App', description: 'Digital pathology system, report management and lab test tracking.' },
  { name: 'ITMaity Lab System', slug: 'itmaity-lab', url: 'https://lab.itmaity.in/', category: 'Diagnostic System', type: 'Web App', description: 'Laboratory management infrastructure and test processing console.' },
  { name: 'ITMaity Lifeline', slug: 'itmaity-lifeline', url: 'https://lifeline.itmaity.in/', category: 'Emergency & Care', type: 'Portal', description: 'Critical care assistance and medical lifeline connectivity platform.' },
  { name: 'HRACFI Billing Software', slug: 'hracfi-billing', url: 'https://hracfi.com/billing/', category: 'Billing & ERP', type: 'Software', description: 'Enterprise cloud billing, invoice generator and GST accounting solution.' },
  { name: 'HRACFI Main Portal', slug: 'hracfi-portal', url: 'https://hracfi.com/', category: 'Corporate', type: 'Website', description: 'Official enterprise foundation portal and institutional directory.' },
  { name: 'HRACFI Task Manager', slug: 'hracfi-task', url: 'https://task.hracfi.com/', category: 'Productivity', type: 'Web App', description: 'Internal team workflow, task assignment and delivery tracker.' },
  { name: 'ITMaity HR Portal', slug: 'itmaity-hr', url: 'https://hr.itmaity.in/', category: 'HRMS', type: 'Web App', description: 'Employee management, attendance monitoring and payroll system.' },
  { name: 'ITMaity Calling System', slug: 'itmaity-calling', url: 'https://calling.itmaity.in/', category: 'Telephony & CRM', type: 'Software', description: 'Lead outreach, cloud calling management and customer support log.' },
  { name: 'GCA Skill Academy', slug: 'gca-skill', url: 'https://gcaskill.com/', category: 'EdTech', type: 'Website', description: 'Professional skill development courses, certificates and learning portal.' },
  { name: 'ThinkIdea', slug: 'thinkidea', url: 'https://thinkidea.in/', category: 'Creative Agency', type: 'Website', description: 'Creative digital marketing, branding strategies and tech innovation.' },
  { name: 'Shriti Jewellers', slug: 'shriti-jewellers', url: 'https://shritijewellers.com/', category: 'Luxury Retail', type: 'Website', description: 'Premium gold, diamond and bridal jewelry catalog showcase.' },
  { name: 'PhoneSathi', slug: 'phonesathi', url: 'https://phonesathi.shop/', category: 'Electronics Store', type: 'Website', description: 'Mobile phones, accessories, gadget repairs and consumer tech shopping.' },
  { name: 'Abol Tabol Shop', slug: 'abol-tabol', url: 'http://aboltabol.shop/', category: 'Online Store', type: 'Website', description: 'Curated lifestyle goods and multi-category online shopping store.' },
  { name: 'Aarti Steel Furniture', slug: 'aarti-steel', url: 'https://aartisteelfurniture.com/', category: 'Manufacturing', type: 'Website', description: 'Durable commercial steel furniture, storage racks and office setups.' },
  { name: 'Roshan Interior', slug: 'roshan-interior', url: 'https://roshaninterior.in/', category: 'Architecture & Decor', type: 'Website', description: 'Turnkey residential and commercial interior styling and modular spaces.' },
  { name: 'Deys Cleaners', slug: 'deys-cleaners', url: 'https://deyscleaners.com/', category: 'Facility Services', type: 'Website', description: 'Professional laundry, dry cleaning and hygiene management platform.' },
];

export const portfolioApps: PortfolioProject[] = [
  { name: 'ITMaity Game Hub', slug: 'itmaity-game-hub', url: 'https://game.itmaity.in/', category: 'Browser Games', type: 'Gaming', description: 'Interactive browser games, player leaderboards and real-time mechanics.' },
  { name: 'DailyFreshNow App', slug: 'dailyfreshnow', url: 'https://play.google.com/store/apps/details?id=com.dailyfreshnow', category: 'Grocery Delivery', type: 'App', description: 'Hyperlocal fresh grocery and daily essential delivery application.' },
  { name: 'Bahala Lottery Results', slug: 'bahala-lottery', url: 'https://play.google.com/store/apps/details?id=com.bahala.lottery', category: 'Lottery App', type: 'App', description: 'Real-time lottery draw updates, ticket checking and live notifications.' },
];

export const networking = {
  heading: 'CCTV & networking, Pan-India.',
  intro:
    'Wi-Fi installs, router setups, CCTV networking and structured cabling for residential, commercial and institutional clients across the country.',
  featured: 'Swiggy Instamart Office Setup',
  locations: [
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
};

export type PricingItem = {
  name: string;
  description: string;
  term: string;
  price: string;
};

export type PricingTab = {
  id: string;
  label: string;
  items: PricingItem[];
};

export const pricingTabs: PricingTab[] = [
  {
    id: 'website',
    label: 'Website',
    items: [
      { name: 'Starter Business Website', description: 'Responsive design, contact form, basic SEO.', term: 'One-time', price: '₹6,999 – ₹9,999' },
      { name: 'Standard Professional Website', description: 'Pro pages, responsive UI, forms, basic SEO and integrations.', term: 'One-time', price: '₹14,999 – ₹24,999' },
      { name: 'E-Commerce Website', description: 'Product catalogue, cart, checkout, payment integration and admin.', term: 'One-time', price: '₹29,999 – ₹79,999' },
    ],
  },
  {
    id: 'mobile-app',
    label: 'Mobile App',
    items: [
      { name: 'Business Android App', description: 'UI, API integration, authentication and deployment support.', term: 'Project', price: '₹39,999 – ₹69,999' },
      { name: 'Custom App (Enterprise)', description: 'Custom workflows, APIs, admin system, integrations and enterprise features.', term: 'Project', price: '₹1,20,000+' },
    ],
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    items: [
      { name: 'Google Business Optimization', description: 'Profile setup, optimization and local presence.', term: 'One-time', price: '₹3,999 – ₹6,999' },
      { name: 'Local SEO / Google Ranking', description: 'On-page improvements, keywords and ranking work.', term: 'Monthly', price: '₹7,999 – ₹14,999' },
      { name: 'Social Media Management', description: 'Content planning, publishing support and management.', term: 'Monthly', price: '₹8,999 – ₹19,999' },
      { name: 'Facebook / Instagram Ads', description: 'Campaign setup and management; ad spend separate.', term: 'Setup + ad budget', price: '₹4,999 – ₹9,999' },
    ],
  },
  {
    id: 'graphics',
    label: 'Graphics Design',
    items: [
      { name: 'Per Creative Design', description: 'Social posts, banners, promotional creatives and revisions.', term: 'Per creative', price: '₹499 – ₹1,499' },
      { name: 'Monthly Graphics Package', description: 'Ongoing graphic design support for business content.', term: 'Monthly', price: '₹5,999 – ₹12,999' },
    ],
  },
  {
    id: 'video',
    label: 'Video Editing',
    items: [
      { name: 'Reels / Shorts (Per Video)', description: 'Short-form editing, cuts, captions, transitions and export.', term: 'Per video', price: '₹1,499 – ₹3,999' },
      { name: 'Monthly Video Package', description: 'Recurring video editing support for social and content production.', term: 'Monthly', price: '₹9,999 – ₹29,999' },
    ],
  },
  {
    id: 'combo',
    label: 'Combo Packages',
    items: [
      { name: 'Startup Combo', description: 'Website plus startup-ready digital setup and supporting creatives.', term: 'Package', price: '₹19,999' },
      { name: 'Business Growth Combo', description: 'Business website plus growth support and selected marketing services.', term: 'Package', price: '₹29,999 – ₹49,999' },
    ],
  },
  {
    id: 'hosting',
    label: 'Hosting',
    items: [
      { name: 'Personal', description: 'Responsive design, website hosting, SSL, SEO and social integration.', term: 'Monthly', price: '₹449' },
      { name: 'Business', description: 'Everything in Personal, tuned for an online business presence.', term: 'Monthly', price: '₹739' },
      { name: 'Business Plus', description: 'Everything in Business, built to attract more customers.', term: 'Monthly', price: '₹1,119' },
    ],
  },
];

export const pricingNote =
  'Prices are indicative ranges and may vary according to project scope, integrations, content, revisions and technical requirements. Corporate and enterprise pricing is available on request.';

export const techStack = [
  'React', 'React Native', 'Node.js', 'Laravel', 'PHP', 'MySQL',
  'MongoDB', 'AWS', 'FastAPI', 'Python', '.NET', 'JavaScript', 'TailwindCSS',
];

export const clients = [
  'GCA Skill', 'Shriti Jewellers', 'Tata 1mg', 'Apollo Health', 'Urban Company',
  'DDS', 'Maa Durga Photography', 'SS Studio', 'Antara Travels', 'RCTV Broadband', 'ABH',
];

export const hardware = [
  { title: 'Desktop Setup', category: 'Workstations', description: 'High-speed business desktops, multi-screen displays and all-in-one workstations.' },
  { title: 'Laptops', category: 'Portable', description: 'Performance ultrabooks and heavy computing laptops configured for productivity.' },
  { title: 'Smart Tablets', category: 'Field Work', description: 'Compact enterprise tablets for sales reps, billing and on-site fieldwork.' },
  { title: 'LAN & Routers', category: 'Networking', description: 'High-throughput dual-band routers, switches and structured enterprise cabling.' },
  { title: 'Scanners & Printers', category: 'Imaging', description: 'Heavy-duty flatbed scanners, receipt units and multi-function laser printers.' },
  { title: 'CCTV Security', category: 'Surveillance', description: '24/7 AI-monitored HD dome cameras, night-vision lenses and NVR storage.' },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: 'What services does ITMAITY offer?',
    answer:
      'We provide IT services including network setup, computer hardware installation, website development and tech support for businesses and individuals. See Our Work for examples.',
  },
  {
    question: 'Do you offer on-site computer support?',
    answer:
      'Yes, we offer both on-site and remote IT support depending on your location and issue type. We serve clients across West Bengal and other states.',
  },
  {
    question: 'Can ITMAITY set up a complete office network?',
    answer:
      'Absolutely. We specialize in LAN/WAN installation, router and switch configuration, structured cabling and secure firewall setups.',
  },
  {
    question: 'Do you also build websites?',
    answer:
      'Yes, we design and develop professional websites with SEO optimization and mobile responsiveness built in from the start.',
  },
  {
    question: 'Can ITMAITY assist in building a website for my business?',
    answer:
      'Yes, we provide website builder tools and custom development to help you create a professional, responsive website tailored to your business requirements.',
  },
  {
    question: 'Where is ITMAITY located?',
    answer:
      'We are based in Raiganj, West Bengal, and serve clients across Kolkata, Durgapur, Siliguri and surrounding areas, with remote services throughout India.',
  },
  {
    question: 'How do I request a quote or book your service?',
    answer:
      'Use the Request a Quote button on this page, message us on WhatsApp, or send your requirements through the contact form. We reply with a scoped quote, usually within one business day.',
  },
  {
    question: 'Do you sell computer hardware too?',
    answer:
      'Yes, we provide high-quality computer parts and accessories. See the Hardware section for the categories we stock and configure.',
  },
  {
    question: 'How can ITMAITY help secure my website?',
    answer:
      'Our security services include website hardening, SSL certificates, managed SSL and backup solutions to protect your site from threats and preserve data integrity.',
  },
  {
    question: "Where can I find more information or assistance regarding ITMAITY's services?",
    answer:
      'Browse this page for services, pricing and past work, or reach out directly through the contact section below. We are happy to walk through specifics.',
  },
];

export const mission =
  'To provide innovative, reliable and affordable IT solutions, including networking, digital services, hardware support and tech education, empowering individuals, businesses and institutions across India to thrive in a digital-first world.';

export const vision =
  "To be recognized as India's most trusted and comprehensive IT service provider, delivering end-to-end solutions that transform technology infrastructure, enhance digital presence and nurture future-ready talent in every corner of the country.";

export const aboutStats = [
  { value: '100%', label: 'Client commitment' },
  { value: '24/7', label: 'End-to-end IT support' },
  { value: 'Pan-India', label: 'Trusted service presence' },
];

import manishMaity from '../assets/team/manish-maity.webp';
import anayJana from '../assets/team/anay-jana.webp';
import tupenShil from '../assets/team/tupen-shil.webp';
import jeetRoy from '../assets/team/jeet-roy.webp';
import ranuBera from '../assets/team/ranu-bera.webp';

export const team = [
  { name: 'Manish Maity', role: 'Operation Head', photo: manishMaity },
  { name: 'Anay Jana', role: 'HR', photo: anayJana },
  { name: 'Tupen Shil', role: 'Senior Developer', photo: tupenShil },
  { name: 'Jeet Roy', role: 'Digital Marketing Executive', photo: jeetRoy },
  { name: 'Ranu Bera', role: 'Junior Developer', photo: ranuBera },
];
