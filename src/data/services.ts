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
  title: 'Software Development and IT Services in Raiganj | ITMAITY',
  description:
    'Software, web, app, ERP, AI, cloud, security and network services from Raiganj, with field installation and support across North Bengal and beyond.',
  eyebrow: 'Services',
  h1: 'Software and IT services, built from Raiganj.',
  intro:
    'ITMAITY builds software and websites from Raiganj and installs the field systems that keep them running. The software pages below are location-qualified for Raiganj and North Bengal. The national commercial work stays on itmaity.com.',
};

export const softwareServices: SoftwareService[] = [
  {
    slug: 'software-development',
    index: '01',
    name: 'Software development',
    title: 'Software Development in Raiganj, West Bengal | ITMAITY',
    description:
      'Custom software development in Raiganj for billing, HR, CRM, lab and operations workflows. We scope the work, build, deploy and support the system.',
    eyebrow: 'Software development',
    h1: 'Software development in Raiganj.',
    summary:
      'Custom web applications and internal tools for billing, HR, CRM, lab and operations work.',
    intro:
      'ITMAITY builds custom software from Raiganj for businesses that have outgrown spreadsheets, disconnected registers or a tool that no longer fits the work. The project starts with the workflow and the data, then the screens. We put the scope in writing before development begins.',
    answer:
      'ITMAITY builds custom software from Raiganj for businesses that have outgrown spreadsheets, disconnected registers or a tool that no longer fits the work. The project starts with the workflow and the data, then the screens. We map the current registers, the exceptions and the report the team needs at closing time. You get a written scope that lists the modules, data, roles, integrations and what is out of scope. We build the core workflow first, test it with real invoices, records or jobs, then add reports and secondary screens. The team sees a working system early instead of a demo at the end. Handover includes training, documentation and support terms. Projects include billing, HR, CRM, lab and operations modules, with role-based access and API integrations. The national software practice and more detail are on itmaity.com.',
    includes: [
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
    ],
    caseStudies: ['hracfi-billing', 'itmaity-hr', 'itmaity-calling', 'itmaity-lab'],
    products: ['billing-software', 'pathology-lab-software'],
    posts: ['billing-software-raiganj-shop'],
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
    title: 'Website Development in Raiganj, West Bengal | ITMAITY',
    description:
      'Website development in Raiganj for shops, clinics, studios and institutions. Fast pages, clear content, WhatsApp and enquiry paths, and local support.',
    eyebrow: 'Web development',
    h1: 'Website development in Raiganj.',
    summary:
      'Business, clinic, catalogue and portfolio websites built for fast phones and clear enquiries.',
    intro:
      'A business website has to do three things: explain what you do, load quickly on a phone, and make it easy to call, message or enquire. We build sites from Raiganj for local businesses and for clients across India, with the content structure agreed before design starts.',
    answer:
      'A business website has to explain what you do, load quickly on a phone, and make it easy to call, message or enquire. ITMAITY builds websites from Raiganj for local businesses and clients across India. We agree the goal and the content first, then plan the page list and navigation. Each page gets one job and one main action. We design with the real content, build the pages, the enquiry path and the technical basics, and size the images rather than uploading full camera files. The site is tested on a phone and a slower connection. On launch we connect the domain, set up SSL, check the forms and links, and hand over the access details. On-page basics include unique titles, descriptions, headings and internal links. The national website practice and more detail are on itmaity.com.',
    includes: [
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
    ],
    caseStudies: ['the-health-care', 'thinkidea', 'shriti-jewellers', 'roshan-interior', 'deys-cleaners', 'gca-skill'],
    products: ['clinic-management-software'],
    posts: [],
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
];

export const serviceBySlug = Object.fromEntries(
  softwareServices.map((service) => [service.slug, service]),
) as Record<string, SoftwareService>;
