export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceProcessStep = {
  title: string;
  body: string;
};

export type ServiceLink = {
  label: string;
  href: string;
};

export type SoftwareService = {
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
  includes: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  caseStudies: string[];
  products: string[];
  posts: string[];
  fieldLinks: ServiceLink[];
  comLink?: ServiceLink;
};

export const servicesHub = {
  title: 'Software, Web and Digital Marketing Services in Raiganj | ITMAITY',
  description:
    'Software development, website development and digital marketing from Raiganj, serving businesses across West Bengal, with field installation and support.',
  eyebrow: 'Services',
  h1: 'Software, web and digital marketing services, built from Raiganj.',
  intro:
    'ITMAITY builds software and websites and runs digital marketing from Raiganj, and installs the field systems that keep them running. The service pages below are written for Raiganj and West Bengal searches. The national commercial work stays on itmaity.com.',
  answer:
    'ITMAITY provides software development, website development and digital marketing from Raiganj, West Bengal, and installs the field systems that keep them running. The software work covers custom applications, ERP and CRM, mobile apps, AI automation, cloud and security. The web work covers business, clinic, catalogue and ecommerce sites. The marketing work covers local SEO, the Google Business Profile, content, social media and ads. The field side covers CCTV, LAN and Wi-Fi, computer hardware, and on-site support with AMC. Both the local Raiganj pages and the India-focused pages are in this section, so you can start from the nearest match. Each service page lists what is included, how the work runs, and the questions to ask before you commit. If you are not sure which service you need, describe the problem and we will tell you the smallest useful step.',
};

export const softwareServices: SoftwareService[] = [
  {
    slug: 'software-development',
    index: '01',
    name: 'Software development',
    title: 'Software Development Company in Raiganj & West Bengal | ITMAITY',
    description:
      'Custom software development company in Raiganj and West Bengal. We build billing, ERP, CRM, lab, HR and operations systems, with scoping, deployment and support.',
    eyebrow: 'Software development',
    h1: 'Software development company in Raiganj and West Bengal.',
    summary:
      'Custom software, web applications, ERP, CRM and internal tools for businesses in Raiganj and across West Bengal.',
    intro:
      'ITMAITY is a software development company in Raiganj, West Bengal. We build custom software for businesses that have outgrown spreadsheets, disconnected registers or a tool that no longer fits the work. The project starts with the workflow and the data, then the screens. We put the scope in writing before development begins, and we support the system after launch.',
    answer:
      'ITMAITY is a software development company in Raiganj, West Bengal. We build custom software for businesses that have outgrown spreadsheets, disconnected registers or a tool that no longer fits the work. The project starts with the workflow and the data, then the screens. We map the current registers, the exceptions and the report the team needs at closing time. You get a written scope that lists the modules, data, roles, integrations and what is out of scope. We build the core workflow first, test it with real invoices, records or jobs, then add reports and secondary screens. The team sees a working system early instead of a demo at the end. Handover includes training, documentation and support terms. Projects include billing, ERP, CRM, HR, lab and operations modules, with role-based access and API integrations. We work with businesses in Raiganj, across West Bengal and beyond.',
    includes: [
      'A Raiganj-based team serving businesses across West Bengal',
      'Custom software, ERP, CRM and internal tools',
      'Workflow and data mapping before development',
      'Web applications, internal tools and admin panels',
      'Billing, HR, CRM, lab and operations modules',
      'API and third-party integrations',
      'Role-based access and records that can be checked later',
      'Deployment, handover and support',
    ],
    process: [
      {
        title: 'Understand the working day',
        body:
          'We talk to the people who use the system, not only the person buying it. The interview covers the current registers, the exceptions and the report the team needs at closing time.',
      },
      {
        title: 'Write the scope',
        body:
          'The scope lists the modules, the data, the roles, the integrations and what is deliberately out of scope. A written scope is what keeps a custom build from growing without a boundary.',
      },
      {
        title: 'Build the core first',
        body:
          'We build the workflow that carries the daily work, then add the reports and secondary screens. The team sees a working system early instead of a demo at the end.',
      },
      {
        title: 'Test with real cases',
        body:
          'The team tests with real invoices, records or jobs before go-live. We fix the gaps that only appear when the system meets the actual work.',
      },
      {
        title: 'Hand over and support',
        body:
          'We train the users, document the system and agree the support terms in writing. A handover is not finished until the local team can run the normal day without us.',
      },
    ],
    faqs: [
      {
        question: 'Do you build software for small businesses?',
        answer:
          'Yes. A small business often needs one workflow done properly, not a large platform. We scope the smallest system that removes the double entry and can grow later.',
      },
      {
        question: 'How long does a custom system take?',
        answer:
          'It depends on the modules, the data and the integrations. We give a staged plan in the written scope instead of a single date before the requirements are clear.',
      },
      {
        question: 'Can you work with our existing software?',
        answer:
          'We review the existing system, its data and any API before promising an integration. Where an integration is not practical, we say so and propose a smaller step.',
      },
      {
        question: 'Do you provide support after launch?',
        answer:
          'Yes, under a support scope agreed in writing. That can cover fixes, small changes, monitoring or a maintenance window, depending on what the system needs.',
      },
      {
        question: 'Do you publish prices for custom software?',
        answer:
          'No. A custom system is priced after the scope is understood. We send a written quote that lists what is included and what is charged separately.',
      },
      {
        question: 'How do I choose the best software development company in Raiganj?',
        answer:
          'Check the written scope, the person who will build the system, the support terms and whether the company can show a working workflow. Ask for a staged plan and the name of the team that handles support. A portfolio page is not enough; ask how the handover and the testing work.',
      },
      {
        question: 'Do you work with businesses outside Raiganj?',
        answer:
          'Yes. We are based in Raiganj and work with businesses across West Bengal and other states. The build, testing and handover can run remotely, and any on-site work is agreed in the written scope.',
      },
    ],
    caseStudies: ['hracfi-billing', 'itmaity-hr', 'itmaity-calling', 'itmaity-lab'],
    products: ['billing-software', 'pathology-lab-software'],
    posts: ['software-development-company-raiganj-guide', 'billing-software-raiganj-shop'],
    fieldLinks: [
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Network installation', href: '/network-installation-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'web-development',
    index: '02',
    name: 'Web development',
    title: 'Website Development Company in Raiganj & West Bengal | ITMAITY',
    description:
      'Website development company in Raiganj and West Bengal. Business, clinic, catalogue and ecommerce websites built for fast phones, clear content and enquiries.',
    eyebrow: 'Web development',
    h1: 'Website development company in Raiganj and West Bengal.',
    summary:
      'Business, clinic, catalogue and ecommerce websites for Raiganj and West Bengal, built for fast phones and clear enquiries.',
    intro:
      'ITMAITY is a website development company in Raiganj, West Bengal. A business website has to do three things: explain what you do, load quickly on a phone, and make it easy to call, message or enquire. We build sites for local businesses and for clients across West Bengal, with the content structure agreed before design starts.',
    answer:
      'ITMAITY is a website development company in Raiganj and West Bengal. A business website has to explain what you do, load quickly on a phone, and make it easy to call, message or enquire. We agree the goal and the content first, then plan the page list and navigation. Each page gets one job and one main action. We design with the real content, build the pages, the enquiry path and the technical basics, and size the images rather than uploading full camera files. The site is tested on a phone and a slower connection. On launch we connect the domain, set up SSL, check the forms and links, and hand over the access details. On-page basics include unique titles, descriptions, headings and internal links. We build business, clinic, catalogue and ecommerce sites for Raiganj and West Bengal.',
    includes: [
      'Website design and development for Raiganj and West Bengal businesses',
      'Ecommerce and catalogue websites',
      'SEO-ready page structure and metadata',
      'Business, clinic, catalogue and portfolio websites',
      'Responsive layouts that work on a phone first',
      'On-page basics: titles, descriptions, headings and internal links',
      'Call, WhatsApp and enquiry paths that are easy to find',
      'Content structure the owner can keep current',
      'Hosting, SSL and deployment',
    ],
    process: [
      {
        title: 'Agree the goal and the content',
        body:
          'A site with no agreed goal becomes a set of pages. We agree what a visitor should do, which pages are needed and who will supply the text and images.',
      },
      {
        title: 'Plan the structure',
        body:
          'The page list and the navigation come before the visual design. Each page gets one job and one main action, so the site does not repeat the same message everywhere.',
      },
      {
        title: 'Design and build',
        body:
          'We design with the real content, then build the pages, the enquiry path and the technical basics. Images are sized and compressed rather than uploaded at full camera resolution.',
      },
      {
        title: 'Test on a phone and a slow connection',
        body:
          'The site is checked on a phone, a desktop and a slower connection. The important content has to appear without waiting for a heavy script or a large image.',
      },
      {
        title: 'Launch and hand over',
        body:
          'We connect the domain, set up SSL, check the forms and links, and hand over the access details. The owner leaves with a site they can update and a support route.',
      },
    ],
    faqs: [
      {
        question: 'Do you build websites for shops in Raiganj?',
        answer:
          'Yes. A local shop site usually needs the products or services, the location, opening hours and a direct call or WhatsApp path. We keep the build focused on those jobs.',
      },
      {
        question: 'Can I update the content myself?',
        answer:
          'Where the site uses a content system, yes. For a small static site, we agree which parts the owner will update and how, so a text change does not need a developer.',
      },
      {
        question: 'Do you handle hosting and SSL?',
        answer:
          'Yes, where the project includes it. We set up the hosting, the certificate and the domain, and we document the access details at handover.',
      },
      {
        question: 'Will the site work on a phone?',
        answer:
          'The layout is designed for a phone first, then expanded for larger screens. We test the real pages on a phone before launch, not only in a desktop preview.',
      },
      {
        question: 'Do you write the content?',
        answer:
          'We can structure the content and edit what the owner supplies. We do not invent client results, reviews or claims. The facts have to come from the business.',
      },
      {
        question: 'How much does a website cost in Raiganj?',
        answer:
          'A website is priced after the page list, the content, the enquiry path, the ecommerce features and the hosting are clear. A small business site and a catalogue with payments are different projects. We send a written quote that lists the pages, the features, the hosting and what is charged separately. We do not publish a fixed package because it would hide the scope.',
      },
      {
        question: 'Do you build websites for businesses outside Raiganj?',
        answer:
          'Yes. We are based in Raiganj and work with businesses across West Bengal and other states. Content, design, build and launch can run remotely, with calls and a shared review link. Any on-site work is agreed in the scope.',
      },
    ],
    caseStudies: ['the-health-care', 'thinkidea', 'shriti-jewellers', 'roshan-interior', 'deys-cleaners', 'gca-skill'],
    products: ['clinic-management-software'],
    posts: ['website-development-cost-raiganj'],
    fieldLinks: [
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national website practice on itmaity.com', href: 'https://itmaity.com/websites/' },
  },
  {
    slug: 'mobile-apps',
    index: '03',
    name: 'Mobile app development',
    title: 'Mobile App Development in Raiganj, West Bengal | ITMAITY',
    description:
      'Android and cross-platform app development in Raiganj for booking, ordering, field work and customer apps, with backend, testing and release support.',
    eyebrow: 'Mobile apps',
    h1: 'Mobile app development in Raiganj.',
    summary:
      'Android and cross-platform apps for booking, ordering, field work and customer-facing flows.',
    intro:
      'We build Android and cross-platform apps for businesses that need a booking, ordering, field or customer flow on a phone. The app is planned with the backend, the notifications and the support model, because an app without those pieces is only a screen.',
    answer:
      'We build Android and cross-platform apps for businesses that need a booking, ordering, field or customer flow on a phone. The app is planned with the backend, the notifications and the support model, because an app without those pieces is only a screen. The first question is what the user does on the phone, in one sentence. If the task does not need a phone, we say so before the project starts. We choose a single Android app, a cross-platform build or a mobile web flow based on the users, not the framework fashion. The app and the backend are built together: accounts, data, notifications and the admin view. We test on real phones, including a slower device and a weak connection. Release support covers the store listing, privacy information and the build, and the client owns the developer account. Updates and maintenance run under an agreed scope.',
    includes: [
      'Android and cross-platform app development',
      'Customer-facing and internal field apps',
      'API and backend integration',
      'Booking, ordering and notification flows',
      'Play Store listing and release support',
      'Handover, updates and maintenance',
    ],
    process: [
      {
        title: 'Define the phone task',
        body:
          'The first question is what the user does on the phone, in one sentence. If the task does not need a phone, we say so before the project starts.',
      },
      {
        title: 'Choose the platform',
        body:
          'A single Android app, a cross-platform build or a mobile web flow each has a different cost and support profile. We choose based on the users, not the framework fashion.',
      },
      {
        title: 'Build the flow with the backend',
        body:
          'The app and the backend are built together: accounts, data, notifications and the admin view. A screen that cannot get its data is not a finished feature.',
      },
      {
        title: 'Test on real devices',
        body:
          'We test on real phones, including a slower device and a weak connection. The app has to fail clearly, not freeze, when the network drops.',
      },
      {
        title: 'Release and support',
        body:
          'We prepare the store listing, the privacy information and the release. After release, updates and support are handled under an agreed scope.',
      },
    ],
    faqs: [
      {
        question: 'Do you build iOS apps?',
        answer:
          'We build cross-platform apps where the requirement fits. The platform choice is confirmed in the scope, after we understand the users and the budget.',
      },
      {
        question: 'Do you publish the app to the Play Store?',
        answer:
          'Yes, where the project includes release support. We prepare the listing, the privacy information and the build, and the client owns the developer account.',
      },
      {
        question: 'Can the app work offline?',
        answer:
          'Some flows can work offline and sync later. It depends on the data and the conflict rules. We confirm what is practical before promising an offline mode.',
      },
      {
        question: 'How do you test the app?',
        answer:
          'We test the real flows on real devices, including a slow connection and a denied permission. The test list is agreed with the client before release.',
      },
      {
        question: 'Do you maintain the app after release?',
        answer:
          'Yes, under a maintenance scope. Store requirements and phone operating systems change, so an app needs a named route for updates.',
      },
    ],
    caseStudies: ['dailyfreshnow', 'bahala-lottery', 'phonesathi'],
    products: ['ai-appointment-booking-software'],
    posts: [],
    fieldLinks: [
      { label: 'Computer hardware', href: '/computer-hardware-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'erp-crm',
    index: '04',
    name: 'ERP and CRM',
    title: 'ERP and CRM Software for Businesses in Raiganj | ITMAITY',
    description:
      'ERP and CRM systems built in Raiganj for billing, inventory, HR, tasks, leads and customer support, with one shared record and role-based access.',
    eyebrow: 'ERP and CRM',
    h1: 'ERP and CRM systems for Raiganj businesses.',
    summary:
      'Billing, inventory, HR, task, lead and customer modules that share one record instead of five registers.',
    intro:
      'An ERP or CRM should match the way the team already works, then remove the double entry. We build billing, inventory, HR, task, lead and customer modules that share one record, so the report at the end of the day is produced by the system rather than assembled by hand.',
    answer:
      'An ERP or CRM should match the way the team already works, then remove the double entry. We build billing, inventory, HR, task, lead and customer modules that share one record, so the report at the end of the day is produced by the system rather than assembled by hand. The work starts by mapping the departments, the records they keep and the handoffs between them, because the gaps usually sit between two departments. We define the shared record and who can change it before building the first module. The first module is the one that carries the most daily work, usually billing or tasks. Once it is in use, we connect the next module in the order the business needs, not a fixed checklist. Each role gets a short training session. Data import, export and handover are agreed in writing.',
    includes: [
      'Billing, inventory and accounting workflows',
      'HR, attendance, leave and task modules',
      'Lead, calling and customer support logs',
      'Dashboards and daily reports',
      'Role-based access for each team',
      'Data import, export and handover',
    ],
    process: [
      {
        title: 'Map the departments',
        body:
          'We list the teams, the records they keep and the handoffs between them. The gaps usually sit between two departments, not inside one screen.',
      },
      {
        title: 'Define the shared record',
        body:
          'A customer, an invoice or a task should exist once. We agree the shared record and the rules for who can change it before building the modules.',
      },
      {
        title: 'Build the first module',
        body:
          'The first module is the one that carries the most daily work, usually billing or tasks. A working first module is a better test than a wide demo.',
      },
      {
        title: 'Connect the next module',
        body:
          'Once the first module is in use, we connect the next one. The order follows the business, not a fixed product checklist.',
      },
      {
        title: 'Train and support',
        body:
          'Each role gets a short training session on the screens it uses. Support and change requests are agreed in writing after handover.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between ERP and CRM?',
        answer:
          'An ERP usually covers operations and money: billing, stock, accounts, HR and tasks. A CRM covers leads, calls and customer relationships. A small business may need one module from each, not a full suite.',
      },
      {
        question: 'Can we start with one module?',
        answer:
          'Yes. Starting with the module that carries the daily work is usually safer than a big-bang rollout. The first module proves the data and the training before the next one.',
      },
      {
        question: 'Can it import our existing data?',
        answer:
          'Where the data is available in a usable format, yes. We check the source, clean the duplicates and agree what will be imported before the migration.',
      },
      {
        question: 'Do you build on top of the ITMAITY products?',
        answer:
          'Some requirements fit the billing or lab products. Others need a custom module. We confirm which route is smaller before the quote.',
      },
      {
        question: 'Do you support multi-branch teams?',
        answer:
          'Yes, where the scope includes it. Multi-branch work needs clear roles, branch-level data and a report that can be read at the centre.',
      },
    ],
    caseStudies: ['hracfi-billing', 'itmaity-hr', 'itmaity-calling', 'hracfi-task'],
    products: ['billing-software'],
    posts: ['billing-software-raiganj-shop'],
    fieldLinks: [
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'ai-automation',
    index: '05',
    name: 'AI and automation',
    title: 'AI Automation and Workflow Systems in Raiganj | ITMAITY',
    description:
      'AI automation in Raiganj for appointment booking, enquiry handling, reports and document workflows, with human handover and clear fallback rules.',
    eyebrow: 'AI and automation',
    h1: 'AI automation and workflow systems in Raiganj.',
    summary:
      'Appointment, enquiry, report and document workflows that use AI where it helps and rules where it does not.',
    intro:
      'AI is useful when it removes a repeated task, not when it is added to a slide. We build appointment, enquiry, reporting and document workflows that use AI where it helps and a normal rule where it does not. Every workflow has a human handover and a fallback path.',
    answer:
      'AI is useful when it removes a repeated task, not when it is added to a slide. We build appointment, enquiry, reporting and document workflows that use AI where it helps and a normal rule where it does not. Every workflow has a human handover and a fallback path. The first workflow should be a task the team repeats every day and can describe clearly. We decide what the system does when it is unsure, when the data is missing and when the customer asks for a person. The first version handles a narrow case end to end. We test it with real messages, bookings or documents, including the awkward cases. We agree what to measure, such as time saved or handovers avoided, and only then add the next case. The workflow is limited to the sources and actions it is allowed to use.',
    includes: [
      'AI appointment booking and reception workflows',
      'WhatsApp and web enquiry automation',
      'Document and report generation',
      'Data extraction and classification',
      'Human handover and approval steps',
      'Monitoring and fallback rules',
    ],
    process: [
      {
        title: 'Pick one repeated task',
        body:
          'The first workflow should be a task the team repeats every day and can describe clearly. A vague goal such as "use AI everywhere" has no test for success.',
      },
      {
        title: 'Define the fallback',
        body:
          'We decide what the system does when it is unsure, when the data is missing and when the customer asks for a person. The fallback is part of the design.',
      },
      {
        title: 'Build a small workflow',
        body:
          'The first version handles a narrow case end to end. A small workflow that works is more useful than a broad demo that needs a person behind it.',
      },
      {
        title: 'Test with real cases',
        body:
          'We run real messages, bookings or documents through the workflow and review the failures. The test set includes the awkward cases, not only the clean ones.',
      },
      {
        title: 'Measure and expand',
        body:
          'We agree what to measure, such as time saved or handovers avoided, and only then add the next case. Automation should earn its next step.',
      },
    ],
    faqs: [
      {
        question: 'What can AI automate in a small business?',
        answer:
          'The common starting points are appointment booking, enquiry replies, document drafts and repetitive data entry. The task should be frequent, text-based and easy to check.',
      },
      {
        question: 'Will the AI answer without a human?',
        answer:
          'It can handle routine cases, but it needs a handover. We define when it must stop and pass the conversation to a person, and we log what happened.',
      },
      {
        question: 'Does it work on WhatsApp?',
        answer:
          'WhatsApp is one of the channels we build for, subject to the account and API rules. The channel mix is confirmed in the scope.',
      },
      {
        question: 'What data do you need?',
        answer:
          'We need the real messages, questions, price rules or document examples the team already uses. Without real examples, the workflow cannot be tested properly.',
      },
      {
        question: 'How do you avoid wrong answers?',
        answer:
          'The workflow is limited to the sources and actions it is allowed to use. When the answer is not in those sources, it says so or hands over instead of guessing.',
      },
    ],
    caseStudies: ['itmaity-hr', 'itmaity-calling'],
    products: ['ai-appointment-booking-software'],
    posts: [],
    fieldLinks: [
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
      { label: 'Network installation', href: '/network-installation-raiganj/' },
    ],
    comLink: {
      label: 'The AI booking product on itmaity.com',
      href: 'https://itmaity.com/ai-appointment-booking-software/',
    },
  },
  {
    slug: 'cloud-devops',
    index: '06',
    name: 'Cloud and DevOps',
    title: 'Cloud, Hosting and DevOps Services in Raiganj | ITMAITY',
    description:
      'Cloud, Linux server, hosting and DevOps support from Raiganj: deployments, SSL, backups, monitoring and a restore plan that is tested before launch.',
    eyebrow: 'Cloud and DevOps',
    h1: 'Cloud, hosting and DevOps from Raiganj.',
    summary:
      'Linux servers, deployments, SSL, backups and monitoring for sites and applications that have to stay up.',
    intro:
      'A site or application is only as good as the place it runs. We set up Linux servers, deployments, backups, SSL and monitoring, then document how to restore the system when something goes wrong. The restore plan is tested, not assumed.',
    answer:
      'A site or application is only as good as the place it runs. We set up Linux servers, deployments, backups, SSL and monitoring, then document how to restore the system when something goes wrong. The restore plan is tested, not assumed. The review starts with the existing hosting, domain, certificate, deployment method and backups. The plan covers the server, runtime, database, storage and access, and states what will not change in the first move. We move or build with a rollback path. We test a restore, a certificate renewal and a deployment rollback, because the failure paths matter when the site is down. The handover includes server details, deployment steps, the backup schedule and monitoring alerts. The team knows who to call. Hosting management is available where the scope includes it. Access details and the escalation route are part of the handover.',
    includes: [
      'Linux server and VPS setup',
      'Deployment pipelines and release checks',
      'SSL, DNS and domain configuration',
      'Backups and restore testing',
      'Monitoring and uptime checks',
      'Documentation and handover',
    ],
    process: [
      {
        title: 'Review the current setup',
        body:
          'We look at the hosting, the domain, the SSL, the deployment method and the backups. The review starts with what exists, not with a preferred stack.',
      },
      {
        title: 'Plan the target',
        body:
          'The plan covers the server, the runtime, the database, the storage and the access. It also states what will not change in the first move.',
      },
      {
        title: 'Move or build',
        body:
          'We move the existing system or build the new one, with a rollback path. A migration without a rollback is a bet, not a plan.',
      },
      {
        title: 'Test the failure paths',
        body:
          'We test a restore, a certificate renewal and a deployment rollback. The failure paths are the part that matters when the site is down.',
      },
      {
        title: 'Document and monitor',
        body:
          'The handover includes the server details, the deployment steps, the backup schedule and the monitoring alerts. The team knows who to call.',
      },
    ],
    faqs: [
      {
        question: 'Do you manage hosting for clients?',
        answer:
          'Yes, where the scope includes it. We manage the server, the deployment, the certificates and the backups, and we document the access and the escalation route.',
      },
      {
        question: 'Can you move an existing site?',
        answer:
          'Yes, after a review of the current hosting and the application. We plan the move with a rollback and test the site before changing the domain.',
      },
      {
        question: 'Do you set up backups?',
        answer:
          'Yes. A backup is only useful if it can be restored, so the scope includes a restore test and a record of where the backup lives.',
      },
      {
        question: 'Do you monitor uptime?',
        answer:
          'We can set up uptime and certificate checks with an alert route. The alert has to reach a person who can act, not only an inbox.',
      },
      {
        question: 'Do you work with AWS or VPS providers?',
        answer:
          'We work with Linux servers and cloud or VPS hosting. The provider is chosen from the requirement and the budget, and confirmed in the written scope.',
      },
    ],
    caseStudies: ['hracfi-billing', 'itmaity-hr', 'itmaity-lab'],
    products: ['billing-software', 'pathology-lab-software'],
    posts: [],
    fieldLinks: [
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'cybersecurity',
    index: '07',
    name: 'Cyber security',
    title: 'Cyber Security and Website Hardening in Raiganj | ITMAITY',
    description:
      'Cyber security support in Raiganj: website hardening, SSL, login and access review, backup checks and practical fixes for local small businesses.',
    eyebrow: 'Cyber security',
    h1: 'Cyber security and website hardening in Raiganj.',
    summary:
      'Practical hardening for websites, logins, access and backups, with a clear list of what was fixed and what remains.',
    intro:
      'Most small-business security work is basic and overdue: patches, access control, backups, SSL and a login that is not shared. We review the site or office system, fix what is exposed and explain what remains. The output is a list, not a scare report.',
    answer:
      'Most small-business security work is basic and overdue: patches, access control, backups, SSL and a login that is not shared. We review the site or office system, fix what is exposed and explain what remains. The output is a list, not a scare report. We agree which site, server or office system is in scope. We check the login, forms, exposed files, certificate and software versions, because the public surface is what an attacker sees first. The first fixes are the ones that are exposed and practical: updates, access, backups and a certificate. We do not start with a tool purchase. Each fix is checked after it is applied. The handover lists what was fixed, what was not, and what the owner should do next, written so a non-specialist can act on it. The scope states what was checked and what was not.',
    includes: [
      'Website and application hardening',
      'SSL, headers and login review',
      'Role-based access and password practice',
      'Backup and restore checks',
      'Malware and suspicious-file review',
      'Office network and device basics',
    ],
    process: [
      {
        title: 'Scope the review',
        body:
          'We agree which site, server or office system is in scope. A review with no boundary becomes either too shallow or too large to act on.',
      },
      {
        title: 'Check the public surface',
        body:
          'We check the login, the forms, the exposed files, the certificate and the software versions. The public surface is what an attacker sees first.',
      },
      {
        title: 'Fix the priority issues',
        body:
          'The first fixes are the ones that are exposed and practical: updates, access, backups and a certificate. We do not start with a tool purchase.',
      },
      {
        title: 'Verify the fix',
        body:
          'Each fix is checked after it is applied. A patch that was not verified is a claim, not a fix.',
      },
      {
        title: 'Document what remains',
        body:
          'The handover lists what was fixed, what was not, and what the owner should do next. The list is written so a non-specialist can act on it.',
      },
    ],
    faqs: [
      {
        question: 'Do you perform security audits?',
        answer:
          'We review the agreed website, server or office system and report the practical issues. The scope states what was checked and what was not.',
      },
      {
        question: 'Can you fix a hacked website?',
        answer:
          'We can investigate and clean a site where the hosting and access allow it. The first step is to preserve the evidence and close the entry point, not only delete the visible files.',
      },
      {
        question: 'Do you provide SSL certificates?',
        answer:
          'Yes, including the certificate setup and renewal. A certificate is one part of the work; the site and the login still need to be maintained.',
      },
      {
        question: 'Is the office network part of this?',
        answer:
          'It can be. The review can cover the router, the Wi-Fi password practice, the shared drives and the devices, or it can stay on the website and server.',
      },
      {
        question: 'What should a small business fix first?',
        answer:
          'Updates, unique admin passwords, a working backup and a valid certificate cover a large part of the practical risk. The order depends on what the review finds.',
      },
    ],
    caseStudies: [],
    products: ['billing-software', 'pathology-lab-software'],
    posts: [],
    fieldLinks: [
      { label: 'Network installation', href: '/network-installation-raiganj/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'network-automation',
    index: '08',
    name: 'Network automation',
    title: 'Network Automation and Server Setup in Raiganj | ITMAITY',
    description:
      'Network automation and server setup in Raiganj: switches, Wi-Fi, backups, monitoring and repeatable checks for offices that need fewer surprises.',
    eyebrow: 'Network automation',
    h1: 'Network automation and server setup in Raiganj.',
    summary:
      'Server, switch and Wi-Fi setup with the checks and automation that report a problem before users do.',
    intro:
      'Networks fail quietly: a switch port fills, a backup job stops, a server runs out of disk. We set up the network and servers, then add the checks and automation that tell you before users do. The work is documented so the next change does not start from guesswork.',
    answer:
      'Networks fail quietly: a switch port fills, a backup job stops, a server runs out of disk. We set up the network and servers, then add the checks and automation that tell you before users do. The work is documented so the next change does not start from guesswork. We survey the building, cable routes, power, rack and devices before designing the data points, switching, internet handoff, Wi-Fi coverage and server or NAS location. We install, terminate, label and test each run, and test Wi-Fi at the points that matter, not only next to the access point. We set up backup, update and monitoring routines, and test the alert route so it reaches a person who can act. The handover includes port labels, device details, the backup schedule and the support route. A future change starts from the document.',
    includes: [
      'Server and network setup',
      'Switch, router and Wi-Fi configuration',
      'Backup and update routines',
      'Monitoring and alerting',
      'Repeatable deployment scripts',
      'Documentation and handover',
    ],
    process: [
      {
        title: 'Survey the site',
        body:
          'We check the building, the cable routes, the power, the rack and the devices. A network plan that ignores the building becomes a set of workarounds.',
      },
      {
        title: 'Design the network',
        body:
          'The design covers the data points, the switching, the internet handoff, the Wi-Fi coverage and the server or NAS location. The scope is agreed before installation.',
      },
      {
        title: 'Install and test',
        body:
          'We install, terminate, label and test each run. Wi-Fi is tested at the points that matter, not only next to the access point.',
      },
      {
        title: 'Add the checks',
        body:
          'We set up the backup, update and monitoring routines that fit the site. The alert route is tested so it reaches a person who can act.',
      },
      {
        title: 'Document and hand over',
        body:
          'The handover includes the port labels, the device details, the backup schedule and the support route. A future change starts from the document.',
      },
    ],
    faqs: [
      {
        question: 'What does network automation mean for a small office?',
        answer:
          'It usually means repeatable checks and scripts for the tasks that are missed: backups, updates, port checks and alerts. It does not require a large operations team.',
      },
      {
        question: 'Do you set up servers?',
        answer:
          'Yes, including the operating system, the services, the storage, the backup and the access. The server scope is agreed with the application it has to run.',
      },
      {
        question: 'Can you monitor an existing network?',
        answer:
          'Yes, after a review. We document what exists, add the checks that are missing and tell you which devices cannot be monitored safely.',
      },
      {
        question: 'Do you work with the network you installed?',
        answer:
          'Yes. The support and maintenance scope can cover the network, the servers and the connected systems under one agreement.',
      },
      {
        question: 'Do you provide documentation?',
        answer:
          'Yes. The handover includes the labels, the device list, the backup schedule and the support route. Documentation is part of the installation, not an extra.',
      },
    ],
    caseStudies: [],
    products: ['billing-software', 'pathology-lab-software'],
    posts: ['lan-cabling-wifi-small-office-north-bengal'],
    fieldLinks: [
      { label: 'Network installation in Raiganj', href: '/network-installation-raiganj/' },
      { label: 'Field deployments', href: '/field-projects/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national software practice on itmaity.com', href: 'https://itmaity.com/software/' },
  },
  {
    slug: 'digital-marketing',
    index: '09',
    name: 'Digital marketing',
    title: 'Digital Marketing Agency in Raiganj & West Bengal | ITMAITY',
    description:
      'Digital marketing agency in Raiganj and West Bengal for local SEO, Google Business Profile, social media, Google Ads and content, with clear monthly reporting.',
    eyebrow: 'Digital marketing',
    h1: 'Digital marketing agency in Raiganj and West Bengal.',
    summary:
      'Local SEO, Google Business Profile, social media, Google Ads and content for businesses in Raiganj and West Bengal.',
    intro:
      'ITMAITY is a digital marketing agency in Raiganj, West Bengal. We work on the parts that move a local business: the Google Business Profile, local search, the website, social media and paid campaigns. We agree the goal and the measurement before the work starts, and we report what changed.',
    answer:
      'ITMAITY is a digital marketing agency in Raiganj, West Bengal. We work on the parts that move a local business: the Google Business Profile, local search, the website, social media and paid campaigns. The first step is a short audit of what is already online: the profile, the site, the pages that rank, the enquiries and the tracking. We agree one goal and the measurement before the work starts. Local SEO covers the profile, categories, services, photos, reviews and citations. Content covers the pages and posts that answer real questions. Paid campaigns are separate and depend on the budget and the offer. We report what changed and what did not. We do not promise a ranking or a lead count. The work is reviewed monthly. The scope is written before the first post or campaign.',
    includes: [
      'Local SEO for Raiganj and West Bengal searches',
      'Google Business Profile setup and monthly updates',
      'Website content and on-page improvements',
      'Social media planning and publishing',
      'Google Ads and Meta Ads setup and review',
      'Analytics, call and enquiry tracking',
      'Monthly reporting with what changed',
    ],
    process: [
      {
        title: 'Audit the current presence',
        body:
          'We check the Google Business Profile, the website, the indexed pages, the enquiry paths and the tracking. The audit starts with what exists, not with a channel list.',
      },
      {
        title: 'Agree one goal and the measurement',
        body:
          'A goal such as more calls, more enquiries or more direction requests is agreed first. We define how it will be measured before any campaign starts.',
      },
      {
        title: 'Fix the profile and the site',
        body:
          'The profile categories, services, hours, photos and links are corrected first. The website pages that receive the traffic are checked for a clear next step.',
      },
      {
        title: 'Publish content and campaigns',
        body:
          'Content answers the questions people actually ask. Paid campaigns are separate and only start when the offer, the budget and the landing page are ready.',
      },
      {
        title: 'Review and adjust',
        body:
          'We review the data every month and keep what works. A channel that does not produce a measurable result is not kept for appearance.',
      },
    ],
    faqs: [
      {
        question: 'What digital marketing services do you offer in Raiganj?',
        answer:
          'We work on local SEO, the Google Business Profile, website content, social media, Google Ads, Meta Ads and enquiry tracking. The mix depends on the goal and the starting point.',
      },
      {
        question: 'Do you guarantee first-page rankings?',
        answer:
          'No. No honest agency can guarantee a Google ranking. We explain the work, the measurement and the time it usually takes, and we report what changed.',
      },
      {
        question: 'How long does local SEO take?',
        answer:
          'It depends on the starting point, the competition and the changes needed. Profile and on-page fixes can show movement in weeks, while steady local ranking usually takes months. We agree the review points in the scope.',
      },
      {
        question: 'Do you manage Google Ads?',
        answer:
          'Yes, where the offer and the landing page are ready. The ad budget is separate from the management work, and the campaign is reviewed against calls or enquiries, not only clicks.',
      },
      {
        question: 'Do you work with businesses outside Raiganj?',
        answer:
          'Yes. We are based in Raiganj and work with businesses across West Bengal and other states. The work runs remotely with calls and a shared reporting link.',
      },
    ],
    caseStudies: [],
    products: [],
    posts: ['digital-marketing-cost-raiganj'],
    fieldLinks: [
      { label: 'Website development', href: '/services/web-development/' },
      { label: 'Software development', href: '/services/software-development/' },
    ],
    comLink: { label: 'Digital marketing on itmaity.com', href: 'https://itmaity.com/digital-marketing/' },
  },
  {
    slug: 'mobile-apps-india',
    index: '10',
    name: 'Mobile app development in India',
    title: 'Mobile App Development India, from Raiganj | ITMAITY',
    description:
      'Mobile app development in India from our Raiganj team: Android, iOS and cross-platform apps with backend, notifications, payments and store release.',
    eyebrow: 'Mobile apps India',
    h1: 'Mobile app development company in India, built from Raiganj.',
    summary:
      'Android, iOS and cross-platform apps for businesses across India, delivered from Raiganj with backend, notifications and store release.',
    intro:
      'ITMAITY builds mobile apps for businesses across India while working from Raiganj, West Bengal. We plan the app with the backend, the notifications and the release, because an app without those pieces is only a screen. Clients in other states work with us through calls, WhatsApp and screen sharing.',
    answer:
      'ITMAITY is a mobile app development company in Raiganj, West Bengal, working with businesses across India. We build Android, iOS and cross-platform apps for booking, ordering, field work and internal use. The first question is what the user does on the phone, in one sentence. If the task does not need a phone, we say so before the project starts. We choose a single Android app, a cross-platform build or a mobile web flow based on the users and the budget. The app and the backend are built together: accounts, data, notifications and the admin view. We test on real phones, including a slower device and a weak connection. Release support covers the store listing, the privacy information and the build, and the client owns the developer account. Updates and maintenance run under an agreed scope, and remote delivery keeps the work moving for clients outside West Bengal.',
    includes: [
      'Android, iOS and cross-platform app development from Raiganj',
      'Customer, booking, ordering and field apps',
      'Backend, API and admin panel built with the app',
      'Push, SMS and WhatsApp notifications',
      'Payment gateway integration',
      'Play Store and App Store release support',
      'Testing on real phones and weak connections',
      'Handover, updates and maintenance',
    ],
    process: [
      {
        title: 'Define the phone task',
        body:
          'The first question is what the user does on the phone, in one sentence. If the task does not need a phone, we say so before the project starts.',
      },
      {
        title: 'Choose the platform',
        body:
          'A single Android app, a cross-platform build or a mobile web flow each has a different cost and support profile. We choose based on the users, not the framework fashion.',
      },
      {
        title: 'Build the flow with the backend',
        body:
          'The app and the backend are built together: accounts, data, notifications and the admin view. A screen that cannot get its data is not a finished feature.',
      },
      {
        title: 'Test on real devices',
        body:
          'We test on real phones, including a slower device and a weak connection. The app has to fail clearly, not freeze, when the network drops.',
      },
      {
        title: 'Release and support',
        body:
          'We prepare the store listing, the privacy information and the release. After release, updates and support are handled under an agreed scope. Remote delivery keeps the work moving for clients outside West Bengal.',
      },
    ],
    faqs: [
      {
        question: 'What does a mobile app development company in India do?',
        answer:
          'It plans the app, designs the screens, builds the app and the backend it needs, connects notifications and payments, tests on real phones and releases it to the Play Store or App Store. ITMAITY does this from Raiganj for clients across India.',
      },
      {
        question: 'Should I build for Android, iOS or both?',
        answer:
          'Most Indian businesses start with Android because it covers the largest share of users. If your customers or staff use iPhones, a cross-platform build with Flutter or React Native gives you both stores from one codebase.',
      },
      {
        question: 'Do I need a backend as well as the app?',
        answer:
          'Yes, for almost every app that stores accounts, orders or messages. The app reads from and writes to a backend and an admin panel. We build both together so the screens have real data.',
      },
      {
        question: 'Can the app work offline?',
        answer:
          'Some flows can work offline and sync later. It depends on the data and the conflict rules. We confirm what is practical before promising an offline mode.',
      },
      {
        question: 'Do you work with clients outside West Bengal?',
        answer:
          'Yes. We are based in Raiganj and work with businesses across India through calls, WhatsApp and screen sharing. Any on-site work is agreed in the written scope.',
      },
    ],
    caseStudies: ['dailyfreshnow', 'bahala-lottery', 'phonesathi'],
    products: ['ai-appointment-booking-software'],
    posts: ['mobile-app-cost-india'],
    fieldLinks: [
      { label: 'Mobile app development from Raiganj', href: '/services/mobile-apps/' },
      { label: 'On-site support and AMC', href: '/it-support-amc-raiganj/' },
    ],
    comLink: { label: 'The national mobile app practice on itmaity.com', href: 'https://itmaity.com/mobile-app-development-india/' },
  },
  {
    slug: 'seo-services-india',
    index: '11',
    name: 'SEO services in India',
    title: 'SEO Services in India from a Raiganj Team | ITMAITY',
    description:
      'SEO services for businesses in India from our Raiganj team: technical audit, on-page work, content, local SEO and Google Business Profile, with clear reporting.',
    eyebrow: 'SEO services India',
    h1: 'SEO services in India, run from Raiganj.',
    summary:
      'Technical SEO, on-page work, content and local SEO for businesses across India, with monthly reporting and no ranking promises.',
    intro:
      'ITMAITY provides SEO services to businesses in India from Raiganj, West Bengal. We work on the site, the service pages, the content, the internal links and the Google Business Profile, then report what changed. We do not promise a ranking or a lead count, because nobody honestly can.',
    answer:
      'ITMAITY provides SEO services in India from Raiganj, West Bengal. We start with a technical audit of indexing, sitemaps, canonicals, duplicate pages, speed and mobile issues, then research the queries your customers actually search. On-page work gives each page one intent, one title and one clear action. Content covers the service pages, guides and cost pages that answer questions before a buyer calls. Local SEO covers the Google Business Profile, categories, services, photos, posts, Q&amp;A and citations. Reporting is plain language: what changed, what did not, and the next step. Technical and on-page fixes can show movement in weeks. Competitive commercial keywords usually take months. We do not buy links, reviews or bulk listings, and we do not promise a ranking. Clients across India work with us remotely, with a shared reporting link and a monthly review call so the work stays visible without an office visit.',
    includes: [
      'Technical SEO audit from Raiganj',
      'Keyword research mapped to one page per intent',
      'On-page titles, headings, internal links and answer blocks',
      'Content: service pages, guides and cost pages',
      'Local SEO and a complete Google Business Profile',
      'Search Console and analytics reporting',
      'Monthly review with what changed',
    ],
    process: [
      {
        title: 'Audit what exists',
        body:
          'We check indexing, sitemaps, robots, canonicals, duplicate pages, broken links, speed and mobile issues. The audit covers the public site, not only one landing page.',
      },
      {
        title: 'Map the queries to pages',
        body:
          'Each real search gets a page with one intent. A page that targets three different intents usually ranks for none of them well.',
      },
      {
        title: 'Fix the site first',
        body:
          'Technical and on-page problems are fixed before content is added. New pages on a broken site do not rank for long.',
      },
      {
        title: 'Add content and local signals',
        body:
          'Service pages, guides and the Google Business Profile are built together, so local and national searches point at the same trusted source.',
      },
      {
        title: 'Report and adjust',
        body:
          'Each month we report what changed, what did not and the next step. A channel that is not producing is stopped, not kept for appearance.',
      },
    ],
    faqs: [
      {
        question: 'What do SEO services in India include?',
        answer:
          'A technical audit, keyword research, on-page work, content, internal links, local SEO and the Google Business Profile, then reporting from Search Console and analytics. ITMAITY works in that order instead of scattering random fixes.',
      },
      {
        question: 'How long does SEO take to show results?',
        answer:
          'Technical and on-page fixes can show movement in a few weeks. Steady ranking for competitive commercial keywords usually takes several months. Local ranking for one area is faster than national ranking for a head term.',
      },
      {
        question: 'Do you guarantee first-page rankings?',
        answer:
          'No. Nobody can honestly guarantee a Google ranking. We explain the work, the measurement and the review points, and we report what changed and what did not.',
      },
      {
        question: 'Can you work with a business outside West Bengal?',
        answer:
          'Yes. We provide SEO services to clients across India and work remotely through calls, shared documents and a reporting link. The work does not need an office visit.',
      },
      {
        question: 'Do you buy links or reviews?',
        answer:
          'No. We do not buy links, reviews or bulk directory listings. Those are against Google guidance and create a risk that is not worth the short-term gain.',
      },
    ],
    caseStudies: [],
    products: [],
    posts: ['digital-marketing-cost-india-guide'],
    fieldLinks: [
      { label: 'Digital marketing services', href: '/services/digital-marketing/' },
      { label: 'Website development', href: '/services/web-development/' },
    ],
    comLink: { label: 'SEO services on itmaity.com', href: 'https://itmaity.com/seo-services-india/' },
  },
  {
    slug: 'hire-developers-india',
    index: '12',
    name: 'Hire dedicated developers in India',
    title: 'Hire Dedicated Developers in India from Raiganj | ITMAITY',
    description:
      'Hire dedicated developers from our Raiganj team for projects across India: Laravel, PHP, Node.js, React, Python and mobile, with a clear monthly scope.',
    eyebrow: 'Hire developers India',
    h1: 'Hire dedicated developers in India, from Raiganj.',
    summary:
      'Named developers and full-stack teams from Raiganj for businesses across India, with a written monthly scope and direct communication.',
    intro:
      'ITMAITY provides dedicated developers from Raiganj, West Bengal, for businesses in India and abroad. You get named people working on your project with a clear monthly scope, instead of an anonymous queue. The roles, hours, reporting and exit terms are agreed in writing before the first invoice.',
    answer:
      'ITMAITY provides dedicated developers from Raiganj, West Bengal, for businesses across India. You get named people working on your project with a clear monthly scope and direct communication. This suits companies that need extra capacity on a long project, a team that can own one product, or a developer with a specific skill such as Laravel, React, Node.js, Python or mobile. The roles, hours, reporting and exit terms are agreed in writing before the first invoice. We introduce the developer and you interview them. A trial period and a notice period are written into the agreement, so you can scale the team up or down. The developers work on your tools and your code, with a short daily or weekly update. The cost depends on seniority, the skill, the hours and the level of management, so we send a written proposal instead of a made-up fixed price.',
    includes: [
      'Dedicated developers and full-stack teams from Raiganj',
      'Laravel, PHP, Node.js, React, Next.js and Python',
      'Flutter and React Native mobile developers',
      'WordPress, QA and DevOps support',
      'Written monthly scope with hours and reporting',
      'Interview and trial period before commitment',
      'Notice period so the team can scale up or down',
    ],
    process: [
      {
        title: 'Agree the role',
        body:
          'We agree the role, the skills, the hours and the time-zone overlap before anyone is introduced.',
      },
      {
        title: 'Meet the developer',
        body:
          'We introduce the developer or the team and you interview them. You are hiring people, not a queue.',
      },
      {
        title: 'Write the scope',
        body:
          'The monthly scope lists the hours, the reporting format, the trial period and the notice period in writing.',
      },
      {
        title: 'Work on your tools',
        body:
          'The developer works on your tools and your code, with a short daily or weekly update and a direct line to you.',
      },
      {
        title: 'Review and scale',
        body:
          'We review the engagement and adjust the team size with the notice period written into the agreement.',
      },
    ],
    faqs: [
      {
        question: 'What does hiring dedicated developers mean?',
        answer:
          'You get named developers working on your project for an agreed monthly scope and hours. They work on your tools and your code, with a direct line to you, instead of an anonymous queue.',
      },
      {
        question: 'Which roles can I hire?',
        answer:
          'Full-stack, frontend, backend, mobile, WordPress, QA and DevOps roles. Common stacks are Laravel, PHP, Node.js, React, Next.js, Python, Flutter and React Native.',
      },
      {
        question: 'Can I interview the developer before starting?',
        answer:
          'Yes. We introduce the developer or the team and you interview them before the engagement starts. A trial period can be agreed in the written scope.',
      },
      {
        question: 'What time zone do the developers work in?',
        answer:
          'The team works from India, and we agree the overlap hours with your time zone in the scope. Communication runs through your own tools and a short daily or weekly update.',
      },
      {
        question: 'Can I scale the team up or down?',
        answer:
          'Yes, with the notice period written into the agreement. You add capacity when the work grows and reduce it when it slows.',
      },
    ],
    caseStudies: ['hracfi-billing', 'itmaity-calling'],
    products: [],
    posts: ['software-development-company-raiganj-guide'],
    fieldLinks: [
      { label: 'Custom software development', href: '/services/software-development/' },
      { label: 'ERP and CRM systems', href: '/services/erp-crm/' },
    ],
    comLink: { label: 'Hire dedicated developers on itmaity.com', href: 'https://itmaity.com/hire-dedicated-developers-india/' },
  },
  {
    slug: 'erp-software-india',
    index: '13',
    name: 'ERP software development in India',
    title: 'ERP Software Development India, from Raiganj | ITMAITY',
    description:
      'Custom ERP software development from our Raiganj team for businesses in India: sales, purchase, inventory, billing, accounts, HR and reports in one record.',
    eyebrow: 'ERP software India',
    h1: 'ERP software development in India, from Raiganj.',
    summary:
      'Custom ERP systems for businesses across India: sales, purchase, inventory, billing, accounts, HR and reports, built from Raiganj.',
    intro:
      'ITMAITY builds custom ERP software from Raiganj, West Bengal, for businesses across India. A ready-made ERP asks you to change your process to fit the software. A custom ERP keeps your working rules and removes the double entry between departments. Most projects start with one department, then add the next module once the first one is in use.',
    answer:
      'ITMAITY builds custom ERP software from Raiganj, West Bengal, for businesses across India. A ready-made ERP asks you to change your process to fit the software. A custom ERP keeps your working rules, your reports and the exceptions that make your business work, and removes the double entry between departments. Modules cover sales and GST billing, purchase and inventory with batch and expiry, accounts, HR and payroll, job work, reports and role-based access with an audit trail. Most projects start with the department that carries the most daily work, then add the next module once the first one is in use. We map the shared record first, so a customer, an invoice or a stock item exists once and is not copied between registers. Multi-branch work gets branch-level data and a head-office view. The price depends on the modules, the data, the integrations and the users, so we send a written scope and a staged plan. Clients across India work with us remotely.',
    includes: [
      'Sales and GST billing with returns and part payments',
      'Purchase, inventory, batch and expiry tracking',
      'Accounts, receivables and payables',
      'HR, attendance and payroll',
      'Job work and production tracking where needed',
      'Reports and role-based dashboards',
      'Data import and staged rollout',
      'Multi-branch data with a head-office view',
    ],
    process: [
      {
        title: 'Map the departments',
        body:
          'We list the teams, the records they keep and the handoffs between them. The gaps usually sit between two departments, not inside one screen.',
      },
      {
        title: 'Define the shared record',
        body:
          'A customer, an invoice or a stock item should exist once. We agree that record and who can change it before building the modules.',
      },
      {
        title: 'Build the first module',
        body:
          'The first module carries the most daily work, usually billing or inventory. A working first module is a better test than a wide demo.',
      },
      {
        title: 'Connect the next module',
        body:
          'Once the first module is in use, we connect the next one. The order follows the business, not a fixed product checklist.',
      },
      {
        title: 'Train and support',
        body:
          'Each role gets a short training session on the screens it uses. Support and change requests are agreed in writing after handover.',
      },
    ],
    faqs: [
      {
        question: 'What is a custom ERP?',
        answer:
          'A custom ERP is one system built around how your company already works: sales, purchase, inventory, billing, accounts, HR and reports. It replaces separate registers and spreadsheets with one shared record.',
      },
      {
        question: 'Why build a custom ERP instead of buying one?',
        answer:
          'A ready-made ERP asks you to change your process to fit the software. A custom ERP keeps your rules, your reports and the exceptions that make your business work.',
      },
      {
        question: 'Can we start with one module?',
        answer:
          'Yes, and we usually recommend it. Starting with the module that carries the daily work proves the data and the training before the next module is added.',
      },
      {
        question: 'Can you import our existing data?',
        answer:
          'Where the data is available in a usable format, yes. We check the source, clean the duplicates and agree what will be imported before the migration.',
      },
      {
        question: 'Do you build ERP systems for companies outside West Bengal?',
        answer:
          'Yes. We build for clients across India and work remotely through calls, WhatsApp and screen sharing. On-site work is agreed in the written scope.',
      },
    ],
    caseStudies: ['hracfi-billing', 'itmaity-hr', 'itmaity-calling'],
    products: ['billing-software'],
    posts: ['software-development-cost-india-guide'],
    fieldLinks: [
      { label: 'ERP and CRM systems', href: '/services/erp-crm/' },
      { label: 'Software development', href: '/services/software-development/' },
    ],
    comLink: { label: 'ERP development on itmaity.com', href: 'https://itmaity.com/erp-software-development-india/' },
  },
  {
    slug: 'crm-software-india',
    index: '14',
    name: 'CRM software development in India',
    title: 'CRM Software Development India, from Raiganj | ITMAITY',
    description:
      'Custom CRM software development from our Raiganj team for businesses in India: leads, calls, follow-ups, quotations, customers and support in one place.',
    eyebrow: 'CRM software India',
    h1: 'CRM software development in India, from Raiganj.',
    summary:
      'Custom CRM systems for sales teams across India: leads, calls, follow-ups, quotations and support, built from Raiganj.',
    intro:
      'ITMAITY builds custom CRM software from Raiganj, West Bengal, for sales teams across India. A CRM usually fails when it is bought before the sales process is clear. We map the stages a lead actually goes through, who owns it at each stage and what has to be recorded, then build the screens around that.',
    answer:
      'ITMAITY builds custom CRM software from Raiganj, West Bengal, for sales teams across India. A CRM usually fails when it is bought before the sales process is clear. We map the stages a lead actually goes through, who owns it at each stage and what has to be recorded, then build the screens around that. The system covers lead capture from forms, WhatsApp and calls, the pipeline with the next action, call logs and follow-up reminders, quotations linked to the customer, support tickets and reports on leads by source and conversion by stage. Roles keep it simple: an agent sees their own leads, a manager sees the team, an owner sees everything. Where the account and API rules allow it, we connect WhatsApp messaging and call logs so the conversation and the lead record stay together. The price depends on the modules, the integrations, the users and the reports, so we send a written scope and a staged plan.',
    includes: [
      'Lead capture from forms, WhatsApp and calls',
      'Pipeline with stages, owner and next action',
      'Call logs, reminders and daily calling list',
      'Quotations linked to the customer record',
      'Support tickets with status and owner',
      'Reports on source, conversion and ageing',
      'Role-based access for agent, manager and owner',
      'WhatsApp and calling integration where allowed',
    ],
    process: [
      {
        title: 'Map the sales stages',
        body:
          'We list the stages a lead actually goes through, who owns it at each stage and what the team must record. A CRM built on a guessed process gets abandoned.',
      },
      {
        title: 'Agree the customer record',
        body:
          'One record per customer, linked to leads, calls, quotations and tickets. Nothing is copied between spreadsheets.',
      },
      {
        title: 'Build leads and follow-ups first',
        body:
          'This is the module that carries the daily work. A working follow-up list is a better test than a wide demo.',
      },
      {
        title: 'Test with the real team',
        body:
          'We test with the team\'s real leads and calls before go-live and fix the gaps that only appear in daily use.',
      },
      {
        title: 'Add quotations, support and reports',
        body:
          'The next modules follow the business order. Each role gets a short training session on the screens it uses.',
      },
    ],
    faqs: [
      {
        question: 'What does a custom CRM do?',
        answer:
          'It stores leads, calls, follow-ups, quotations, customer records and support in one place, shaped around your sales stages. The team records the next action on each lead instead of keeping it in a notebook.',
      },
      {
        question: 'Why do CRMs fail in small businesses?',
        answer:
          'Usually because the CRM is bought before the sales process is clear, or because the team is not part of the design. We map the real stages and the owners first, then build screens the team will actually use.',
      },
      {
        question: 'Can the CRM connect to WhatsApp and calling?',
        answer:
          'Where the account and API rules allow it, yes. We can connect WhatsApp messaging and call logs so the conversation and the lead record stay together.',
      },
      {
        question: 'How much does custom CRM development cost in India?',
        answer:
          'The price depends on the modules, the integrations, the number of users and the reports. We send a written scope and a staged plan after we understand the sales process.',
      },
      {
        question: 'Can you build a CRM for a team outside West Bengal?',
        answer:
          'Yes. We build for clients across India and work remotely through calls, WhatsApp and screen sharing. On-site work is agreed in the written scope.',
      },
    ],
    caseStudies: ['itmaity-calling', 'hracfi-task'],
    products: [],
    posts: ['software-development-company-raiganj-guide'],
    fieldLinks: [
      { label: 'ERP and CRM systems', href: '/services/erp-crm/' },
      { label: 'AI and automation', href: '/services/ai-automation/' },
    ],
    comLink: { label: 'CRM development on itmaity.com', href: 'https://itmaity.com/crm-software-development-india/' },
  },
  {
    slug: 'ai-development-india',
    index: '15',
    name: 'AI development in India',
    title: 'AI Development Company in India, from Raiganj | ITMAITY',
    description:
      'AI development from our Raiganj team for businesses in India: AI agents, WhatsApp reception, document handling and workflow automation with human handover.',
    eyebrow: 'AI development India',
    h1: 'AI development in India, from Raiganj.',
    summary:
      'AI agents, automation and document workflows for businesses across India, built from Raiganj with a human handover on every flow.',
    intro:
      'ITMAITY builds AI systems from Raiganj, West Bengal, for businesses across India. AI is useful when it removes a repeated task, not when it is added to a slide. We build appointment, enquiry, reporting and document workflows that use AI where it helps and a normal rule where it does not. Every workflow has a human handover and a fallback path.',
    answer:
      'ITMAITY builds AI systems from Raiganj, West Bengal, for businesses across India. AI is useful when it removes a repeated task, not when it is added to a slide. We build appointment, enquiry, reporting and document workflows that use AI where it helps and a normal rule where it does not. Every workflow has a human handover and a fallback path. The first workflow should be a task the team repeats every day and can describe clearly. We decide what the system does when it is unsure, when the data is missing and when the customer asks for a person. The first version handles a narrow case end to end, tested with real messages, bookings or documents, including the awkward cases. We agree what to measure, such as time saved or handovers avoided, and only then add the next case. The workflow is limited to the sources and actions it is allowed to use, so it says so or hands over instead of guessing.',
    includes: [
      'AI reception and appointment booking on calls and WhatsApp',
      'Enquiry replies limited to your approved sources',
      'Document and report drafting from your templates',
      'Data extraction and classification from forms and files',
      'Human handover and approval steps',
      'Monitoring, logging and fallback rules',
      'Evaluation with your real messages and documents',
    ],
    process: [
      {
        title: 'Pick one repeated task',
        body:
          'The first workflow should be a task the team repeats every day and can describe clearly. A vague goal such as "use AI everywhere" has no test for success.',
      },
      {
        title: 'Define the fallback',
        body:
          'We decide what the system does when it is unsure, when the data is missing and when the customer asks for a person. The fallback is part of the design.',
      },
      {
        title: 'Build a small workflow',
        body:
          'The first version handles a narrow case end to end. A small workflow that works is more useful than a broad demo that needs a person behind it.',
      },
      {
        title: 'Test with real cases',
        body:
          'We run real messages, bookings or documents through the workflow and review the failures. The test set includes the awkward cases, not only the clean ones.',
      },
      {
        title: 'Measure and expand',
        body:
          'We agree what to measure, such as time saved or handovers avoided, and only then add the next case. Automation should earn its next step.',
      },
    ],
    faqs: [
      {
        question: 'What can AI automate in a small business?',
        answer:
          'The common starting points are appointment booking, enquiry replies, document drafts and repetitive data entry. The task should be frequent, text-based and easy to check.',
      },
      {
        question: 'Will the AI answer without a human?',
        answer:
          'It can handle routine cases, but it needs a handover. We define when it must stop and pass the conversation to a person, and we log what happened.',
      },
      {
        question: 'How do you avoid wrong answers?',
        answer:
          'The workflow is limited to the sources and actions it is allowed to use. When the answer is not in those sources, it says so or hands over instead of guessing.',
      },
      {
        question: 'What data do you need to build it?',
        answer:
          'We need the real messages, questions, price rules or document examples the team already uses. Without real examples, the workflow cannot be tested properly.',
      },
      {
        question: 'Can you build AI for a business outside West Bengal?',
        answer:
          'Yes. We build for clients across India and work remotely through calls, WhatsApp and screen sharing. On-site work, if any, is agreed in the written scope.',
      },
    ],
    caseStudies: ['itmaity-hr', 'itmaity-calling'],
    products: ['ai-appointment-booking-software'],
    posts: ['ai-automation-cost-india'],
    fieldLinks: [
      { label: 'AI and automation from Raiganj', href: '/services/ai-automation/' },
      { label: 'AI appointment booking product', href: '/products/ai-appointment-booking-software/' },
    ],
    comLink: { label: 'AI development on itmaity.com', href: 'https://itmaity.com/ai-development-company-india/' },
  },
  {
    slug: 'wordpress-development-india',
    index: '16',
    name: 'WordPress development in India',
    title: 'WordPress Development Company in India, Raiganj | ITMAITY',
    description:
      'WordPress development from our Raiganj team for businesses in India: fast themes, plugins, WooCommerce stores, speed fixes and secure support.',
    eyebrow: 'WordPress India',
    h1: 'WordPress development in India, from Raiganj.',
    summary:
      'WordPress themes, plugins, WooCommerce stores and speed fixes for businesses across India, delivered from Raiganj.',
    intro:
      'ITMAITY builds and fixes WordPress sites from Raiganj, West Bengal, for businesses across India. WordPress is a good choice when the owner wants to update the site without a developer. It is a poor choice when it is left unmaintained. We build it so it stays fast and updated.',
    answer:
      'ITMAITY builds and fixes WordPress sites from Raiganj, West Bengal, for businesses across India. WordPress is a good choice when the owner wants to update pages and posts without a developer. It is a poor choice when it is left unmaintained, because plugins go stale and the site slows down. We build a clean theme or a child theme, keep the plugin count small, size the images, and set up caching and a backup. For shops we build WooCommerce with the products, payments, shipping and tax configured properly. For existing sites we do a speed and security pass: remove unused plugins, fix the database, correct the titles and add the missing pages. Handover includes the admin access, a short training session and the update routine. The price depends on the page count, the store features, the plugins and the work on the existing content.',
    includes: [
      'Custom themes and child themes',
      'WooCommerce stores with payments and shipping',
      'Plugin selection and a small plugin footprint',
      'Speed work: images, caching, database cleanup',
      'Migration from another platform',
      'Security basics and backups',
      'Admin handover and a short training session',
    ],
    process: [
      {
        title: 'Decide if WordPress is right',
        body:
          'WordPress fits a site the owner updates often. For a small static site or a heavy custom app, another route can be cheaper and faster. We say so before the build.',
      },
      {
        title: 'Plan the page list',
        body:
          'The pages, the templates and the content come before the theme. A theme chosen first forces the content into its shape.',
      },
      {
        title: 'Build with a small plugin set',
        body:
          'Every plugin is a maintenance cost and a risk. We add a plugin only when it does a job that cannot be done simply.',
      },
      {
        title: 'Test speed and mobile',
        body:
          'We test the real pages on a phone and a slower connection, then fix images, caching and scripts until it loads quickly.',
      },
      {
        title: 'Hand over and maintain',
        body:
          'You get the admin access, a short training session, the update routine and a backup. Maintenance can continue under an agreed scope.',
      },
    ],
    faqs: [
      {
        question: 'Why choose WordPress for a business site?',
        answer:
          'Because the owner can update pages and posts without a developer, and the platform has a large plugin ecosystem. It works best when the plugin count stays small and the site is maintained.',
      },
      {
        question: 'Do you build WooCommerce stores?',
        answer:
          'Yes. We set up products, variants, payments, shipping, tax and order emails, and test a real order before launch.',
      },
      {
        question: 'Can you fix a slow WordPress site?',
        answer:
          'Usually. We check the plugins, the theme, the images, the database and the hosting, then fix the biggest causes first. Some sites need a rebuild rather than a patch, and we say so.',
      },
      {
        question: 'Do you migrate a site to WordPress?',
        answer:
          'Yes, where the content can be exported cleanly. We keep the URLs or set up redirects so the search rankings are not lost.',
      },
      {
        question: 'Do you maintain WordPress sites?',
        answer:
          'Yes, under a maintenance scope that covers core and plugin updates, backups, security checks and a small monthly content allowance.',
      },
    ],
    caseStudies: ['the-health-care', 'gca-skill', 'shriti-jewellers'],
    products: [],
    posts: ['website-development-cost-india-guide'],
    fieldLinks: [
      { label: 'Website development', href: '/services/web-development/' },
      { label: 'Website cost in Raiganj', href: '/blog/website-development-cost-raiganj/' },
    ],
    comLink: { label: 'WordPress development on itmaity.com', href: 'https://itmaity.com/wordpress-development-company-india/' },
  },
  {
    slug: 'shopify-development-india',
    index: '17',
    name: 'Shopify development in India',
    title: 'Shopify Development in India, from Raiganj | ITMAITY',
    description:
      'Shopify store setup from our Raiganj team for businesses in India: theme setup, products, payments, shipping, apps and a handover your team can run.',
    eyebrow: 'Shopify India',
    h1: 'Shopify store development in India, from Raiganj.',
    summary:
      'Shopify store setup and customisation for businesses across India, delivered from Raiganj with payments, shipping and a clean handover.',
    intro:
      'ITMAITY sets up and customises Shopify stores from Raiganj, West Bengal, for businesses across India. Shopify suits a business that wants to sell quickly without running its own server. The work is in the setup: the products, the payments, the shipping, the tax, the apps and the theme.',
    answer:
      'ITMAITY sets up and customises Shopify stores from Raiganj, West Bengal, for businesses in India. Shopify suits a business that wants to start selling without running its own server, and it keeps the payments, security and updates in one place. The work is in the setup: the theme, the products and variants, the collections, the payment gateway, the shipping rates, the GST, the order emails and the apps. We keep the app count small, because every app adds a monthly cost and a page-speed penalty. For a store that has outgrown Shopify or needs rules it cannot express, a custom store built as software is the better route, and we say so before the build. Handover covers the admin, the order flow and a short training session. The price depends on the theme work, the number of products, the payment and shipping rules and the apps.',
    includes: [
      'Shopify theme setup and customisation',
      'Product, variant and collection setup',
      'Payment gateway and COD setup',
      'Shipping rates, zones and GST',
      'Order emails and notifications',
      'App selection kept to a minimum',
      'Admin handover and training',
    ],
    process: [
      {
        title: 'Check Shopify is the right fit',
        body:
          'Shopify suits a standard retail catalogue. If the business needs unusual pricing, B2B rules or deep integration with its own software, a custom store is better. We say so first.',
      },
      {
        title: 'Set up the catalogue',
        body:
          'Products, variants, collections and the images are prepared before the theme is finished, so the store launches with real content.',
      },
      {
        title: 'Configure money and delivery',
        body:
          'Payments, COD, shipping rates, zones and GST are set up and tested with a real order before launch.',
      },
      {
        title: 'Keep apps and speed under control',
        body:
          'Every app is a cost and a speed penalty. We add only what the store needs and check the theme speed after each one.',
      },
      {
        title: 'Hand over and train',
        body:
          'You get the admin access, the order flow and a short training session so the team can run the store without us.',
      },
    ],
    faqs: [
      {
        question: 'What does Shopify development include?',
        answer:
          'Theme setup, products and variants, collections, payment gateway, shipping rates, GST, order emails, the necessary apps and a handover. We test a real order before launch.',
      },
      {
        question: 'Shopify or a custom store: which is better?',
        answer:
          'Shopify is faster to launch and keeps hosting, payments and security in one place. A custom store gives more control and lower long-term fees, but costs more to build. The right choice depends on the catalogue and the rules.',
      },
      {
        question: 'Do you charge a monthly fee for Shopify?',
        answer:
          'No. The Shopify subscription and app fees are paid by you to Shopify and the app providers. We charge for the setup, customisation and support.',
      },
      {
        question: 'Can you move an existing store to Shopify?',
        answer:
          'Yes, where the products and content can be exported cleanly. We keep the URLs or set up redirects so the search rankings are not lost.',
      },
      {
        question: 'Can you improve the speed of a slow Shopify store?',
        answer:
          'Usually. The common causes are heavy themes, too many apps and oversized images. We remove what is not needed and optimise the rest.',
      },
    ],
    caseStudies: ['phonesathi', 'shriti-jewellers', 'abol-tabol'],
    products: [],
    posts: ['website-development-cost-india-guide'],
    fieldLinks: [
      { label: 'Ecommerce websites', href: '/services/web-development/' },
      { label: 'Website cost in Raiganj', href: '/blog/website-development-cost-raiganj/' },
    ],
    comLink: { label: 'Shopify development on itmaity.com', href: 'https://itmaity.com/shopify-development-company-india/' },
  },
];

export const serviceBySlug = Object.fromEntries(
  softwareServices.map((service) => [service.slug, service]),
) as Record<string, SoftwareService>;
