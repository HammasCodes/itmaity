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
  answer:
    'These guides answer the questions we hear before a site visit or a software demo in Raiganj and across India. They cover CCTV planning and cost, office LAN and Wi-Fi design, computer buying, AMC scope, billing software checks, website and software costs, and digital marketing costs. Each guide explains what decides the scope, what to check in a quote, and what to ask before you commit. They are written from real jobs rather than a template, and they say plainly what cannot be judged without a survey. No prices are published here, because a real quote needs the site or the workflow. Start with the guide closest to your decision, then use the service pages for the detail on how the work runs. If a question you need is not covered, send it and we will add it.',
};

export const blogPosts: BlogPost[] = [

  {
    slug: 'website-maintenance-cost-india',
    category: 'Websites',
    title: 'Website Maintenance Cost in India: What You Pay For',
    description:
      'What website maintenance cost in India covers: domain, hosting, SSL, email, backups, updates and support, and how to check what your quote already includes.',
    h1: 'Website maintenance cost in India: what you pay for.',
    eyebrow: 'Website guide',
    published: '2026-12-08',
    readingTime: '6 min read',
    intro:
      'A website has a build cost and a running cost. The running cost is the part most quotes leave out: the domain, the hosting, the certificate, the email, the backups and the updates. This guide lists what continues after launch so you can compare two quotes on the full figure.',
    answer:
      'What does website maintenance cost in India? The annual running cost covers the domain renewal, the web hosting, the SSL certificate, business email on your own domain, backups and security, and updates and maintenance. Each item is separate and each can be included in a quote or charged extra. Some hosts bundle the certificate and email with the hosting, and some charge for each. Backups are only useful if a restore has been tested, so ask where the copy lives and who restores it. Updates matter because a plugin or theme left alone is the usual cause of a slow or hacked site. Ask every agency which items are included and which are extra, and ask for the yearly figure in writing before you sign. A cheap build with an unclear running cost is not the cheaper option over three years.',
    takeaways: [
      'The build is one cost; the domain, hosting and support continue.',
      'Backups only count if a restore has been tested.',
      'Ask which items are included and which are extra.',
      'Compare the three-year figure, not the first invoice.',
    ],
    sections: [
      {
        heading: 'The items that continue every year',
        paragraphs: [
          'The domain name is renewed every year. The hosting is the server that keeps the site online, usually paid monthly or yearly. The SSL certificate gives the padlock and the https in the browser, and it is sometimes included with the hosting and sometimes charged separately.',
          'Business email on your own domain, such as name@yourcompany.com, is another running item. So are backups and security, and the updates and maintenance that keep the software current.',
        ],
        bullets: [
          'Domain name renewal',
          'Web hosting, monthly or yearly',
          'SSL certificate',
          'Business email on your domain',
          'Backups and security',
          'Updates and maintenance',
        ],
      },
      {
        heading: 'Why maintenance is not optional',
        paragraphs: [
          'A site left alone does not stay the same. Plugins and themes release updates, browsers change, and the hosting stack moves on. An unpatched plugin is the most common way a small business site becomes slow, or gets compromised.',
          'Maintenance also covers the small content changes that pile up: a new service, a changed phone number, a new offer. If nobody owns that, the site slowly stops matching the business.',
        ],
      },
      {
        heading: 'Backups: ask for the restore, not the copy',
        paragraphs: [
          'A backup is only useful if it can be restored. Ask where the copy lives, how often it runs, and who performs the restore if the site breaks.',
          'A host that keeps a daily copy but cannot restore it quickly is not giving you a backup plan. The test is a real restore, not a settings screen that says daily.',
        ],
      },
      {
        heading: 'What a maintenance scope should list',
        paragraphs: [
          'A written scope should name the platform, the update routine, the backup schedule, the security checks and a small monthly content allowance. It should also say what is charged separately, such as a large content change or a new page.',
          'Ask for the response route too. A maintenance plan without a way to report a problem is a schedule, not support.',
        ],
        bullets: [
          'Platform and version updates',
          'Backup schedule and a tested restore',
          'Security and uptime checks',
          'A monthly content allowance',
          'What is charged separately',
          'How to report a problem',
        ],
      },
      {
        heading: 'How to compare two maintenance quotes',
        paragraphs: [
          'Put the annual figures side by side for domain, hosting, certificate, email, backups and support. Then add the build cost for the first year and the running cost for three years.',
          'The lower first invoice often loses over three years, because the running items sit outside the quote. Ask for the full yearly figure in writing, and ask what happens if you stop paying.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does website maintenance cost in India?',
        answer:
          'It depends on the platform, the hosting, the number of updates and the support level. Ask for a written yearly figure that names the domain, hosting, certificate, email, backups and support separately, so two quotes can be compared.',
      },
      {
        question: 'Do I have to pay every year after the website is made?',
        answer:
          'Yes, for some items. The domain is renewed every year, and hosting, email, backups and maintenance continue while you use them. Ask for those costs before you sign, not after launch.',
      },
      {
        question: 'Can I skip maintenance to save money?',
        answer:
          'You can, but the risk is a slow or compromised site. Plugin and theme updates, browser changes and hosting changes do not stop. A small monthly scope is usually cheaper than one emergency repair.',
      },
      {
        question: 'Who should own the domain and hosting account?',
        answer:
          'You should, wherever possible, with the agency holding access to do the work. That keeps the site and the email under your control if the relationship changes.',
      },
      {
        question: 'Does maintenance include content changes?',
        answer:
          'A small allowance usually does. Large changes, new pages and new sections are normally quoted separately. Ask what the allowance covers and what happens when it runs out.',
      },
    ],
    related: {
      links: [
        { label: 'Website development', href: '/services/web-development/', note: 'Business, clinic and ecommerce sites.' },
        { label: 'Website development cost in India', href: '/blog/website-development-cost-india-guide/', note: 'What decides the build price.' },
        { label: 'WordPress development in India', href: '/services/wordpress-development-india/', note: 'Themes, plugins and updates.' },
      ],
      posts: ['website-development-cost-india-guide', 'website-development-cost-raiganj'],
    },
  },
  {
    slug: 'gst-billing-software-retail-shop',
    category: 'Software',
    title: 'GST Billing Software for a Retail Shop: What to Check',
    description:
      'What a GST billing software for a retail shop must do: tax invoice format, HSN and SAC, CGST and SGST split, barcode billing, stock, dues and exports.',
    h1: 'GST billing software for a retail shop: what to check.',
    eyebrow: 'Billing guide',
    published: '2026-12-08',
    readingTime: '6 min read',
    intro:
      'A retail counter needs three things from billing software: an invoice that your accountant accepts, a bill that takes seconds, and a stock count that matches the shelf. Everything else is secondary. This guide is the checklist we use before a demo.',
    answer:
      'What should GST billing software for a retail shop do? It must create a tax invoice with your GSTIN, the buyer details, HSN or SAC codes on each line, the tax rate and a CGST and SGST split, printed on your letterhead with your signature. It must bill fast at the counter, by barcode scan or item search, with part payments, round off and delivery notes on the same screen. It must reduce stock as each bill is saved and warn on low stock. It must keep a dues list with a customer ledger, so you know who owes what. It should send the receipt on WhatsApp so the customer keeps a copy. It should export your data to Excel or CSV, because your accountant will ask. And it needs local support, because a counter that stops on a Saturday needs a person, not a ticket queue. Confirm your own tax treatment with your accountant.',
    takeaways: [
      'The tax invoice format comes first, before the screens.',
      'Barcode billing and stock must move together.',
      'A dues list with a customer ledger is not optional.',
      'Data export and local support decide the long term.',
    ],
    sections: [
      {
        heading: 'The tax invoice format',
        paragraphs: [
          'Check that the invoice carries your GSTIN, the buyer details, HSN or SAC codes on each line, the tax rate and a CGST and SGST split, and that it prints on your letterhead with your signature.',
          'Ask to see a sample invoice before you decide, not a screenshot of a dashboard. The invoice is the document your accountant and your customer actually see.',
        ],
      },
      {
        heading: 'Counter speed and barcode billing',
        paragraphs: [
          'A retail counter cannot wait. Look for a screen where you scan a barcode or search by name, set the quantity, and the rate and tax come from the catalogue.',
          'Part payments, round off and delivery notes should sit on the same screen. If billing needs three windows, the counter will find a shortcut that breaks the books.',
        ],
      },
      {
        heading: 'Stock, dues and the customer ledger',
        paragraphs: [
          'Stock should move as each bill is saved, so the count stays true. Categories, brands, purchase and sale rates and low stock alerts help you reorder before an item runs out.',
          'For credit customers, every unpaid invoice should sit in one dues list with a ledger behind it. Record a part payment and the balance should change on that invoice, not in a separate register.',
        ],
        bullets: [
          'Stock reduces as the bill saves',
          'Low stock alerts by item',
          'One dues list across all invoices',
          'A ledger per customer',
        ],
      },
      {
        heading: 'Receipts, exports and the accountant',
        paragraphs: [
          'Sending the invoice on WhatsApp saves printing and retyping the number. It also gives the customer a copy they can find later.',
          'Ask whether the data exports to Excel or CSV at any time. Your accountant will ask for it, and a system that traps your own data is a risk, not a feature.',
        ],
      },
      {
        heading: 'Support you can actually reach',
        paragraphs: [
          'When the counter stops, the question is who answers. Ask how support works, who is called and how quickly they reply.',
          'A local team matters here. A billing system that nobody can reach on a busy Saturday costs more than the difference in the licence fee.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is GST billing software?',
        answer:
          'It is a billing program that creates GST tax invoices with HSN or SAC codes and a CGST and SGST split, records payments and dues, tracks stock and produces the sales reports your accountant needs.',
      },
      {
        question: 'Is free billing software enough for a shop?',
        answer:
          'Free tools can be enough for very few invoices. As you add staff, stock and credit customers, check whether the free version supports GST, stock, dues, backup and data export, and what happens to your data if the tool changes.',
      },
      {
        question: 'Can it bill by barcode at the counter?',
        answer:
          'It should. Scan a barcode or search by item name, set the quantity, and the rate and tax come from the catalogue. Part payments, round off and delivery notes should be on the same screen.',
      },
      {
        question: 'Can I move my item list from Excel?',
        answer:
          'Good software imports products in bulk from Excel or CSV, and lets you export your data later. If you are moving from another app, ask what can be carried across during the demo.',
      },
      {
        question: 'Does it work on more than one counter?',
        answer:
          'That depends on the plan and the users. Multi-counter shops need one set of books with a separate login for each person, so ask how the shop sees all counters together.',
      },
    ],
    related: {
      links: [
        { label: 'Billing software', href: '/products/billing-software/', note: 'GST invoices, barcode POS, stock and dues.' },
        { label: 'Billing software for a Raiganj shop', href: '/blog/billing-software-raiganj-shop/', note: 'The local version of this checklist.' },
        { label: 'Custom software', href: '/services/software-development/', note: 'When a product does not fit the process.' },
      ],
      posts: ['billing-software-raiganj-shop', 'custom-vs-readymade-software-india'],
    },
  },
  {
    slug: 'seo-cost-india',
    category: 'Digital marketing',
    title: 'SEO Cost in India: What a Monthly SEO Scope Covers',
    description:
      'What SEO cost in India covers: audit, keyword research, on-page work, content, local SEO and reporting, and how to compare two monthly SEO scopes.',
    h1: 'SEO cost in India: what a monthly scope covers.',
    eyebrow: 'SEO guide',
    published: '2026-12-08',
    readingTime: '6 min read',
    intro:
      'SEO is usually a monthly scope, not a one-time payment, because the work continues: technical checks, new pages, content and reporting. The monthly figure depends on the size of the site, the competition, how much content is needed and whether local SEO is included.',
    answer:
      'What does SEO cost in India? SEO is usually priced as a monthly scope rather than a one-time payment, because the work continues. The figure depends on the size of the site, the competition for the keywords, how much content is needed and whether local SEO is included. A scope should name the work: the technical audit, the keyword research, the on-page changes, the pages and guides written each month, the local SEO and profile work, the internal links, and the reporting. Ask whether the price includes content writing or only the structure. Ask what is charged separately, such as new pages or ads. Compare two quotes on the named work, not the headline figure. Nobody can honestly guarantee a ranking, so a scope that promises a position is a warning sign, not a feature.',
    takeaways: [
      'SEO is a monthly scope, not a one-time payment.',
      'Content writing is the line most quotes leave vague.',
      'Local SEO and national SEO are different scopes.',
      'A guaranteed ranking is a warning sign.',
    ],
    sections: [
      {
        heading: 'Why SEO is a monthly cost',
        paragraphs: [
          'Search engines need time to find and trust changes. The work is not a single fix: pages are added, technical checks repeat, content is published and results are reviewed.',
          'A one-time SEO payment usually buys an audit and a list of fixes. After that, nothing moves, because nobody is doing the ongoing work.',
        ],
      },
      {
        heading: 'What a monthly scope should name',
        paragraphs: [
          'A written scope should list the technical checks, the keyword research, the on-page changes, the number of pages or guides produced, the local SEO work and the reporting.',
          'If it does not name the count, ask. Three posts a month and one post a month are different scopes at the same price.',
        ],
        bullets: [
          'Technical audit and fixes',
          'Keyword research and page mapping',
          'On-page titles, headings and internal links',
          'Pages or guides produced each month',
          'Local SEO and profile work',
          'Reporting and a review call',
        ],
      },
      {
        heading: 'Local SEO versus national SEO',
        paragraphs: [
          'Local SEO is a smaller scope: the Business Profile, the local pages, the citations and reviews. It usually costs less because the competition is narrower.',
          'National SEO for a competitive head term is a much larger scope, because it needs more content and more authority. Two agencies quoting very different figures are often quoting different scopes, not different skill.',
        ],
      },
      {
        heading: 'Content: the line to read carefully',
        paragraphs: [
          'Content is usually the largest part of the monthly hours. Ask who writes it, how long each piece is, how many revisions are included and who approves it.',
          'A scope that promises a number of posts without saying who writes them is not comparable. Writing, editing and fact-checking are separate from publishing.',
        ],
      },
      {
        heading: 'How to compare two SEO quotes',
        paragraphs: [
          'Ask both teams for the same written scope, then compare the named work line by line: the pages, the content, the local work and the reporting.',
          'Ask what happens if nothing moves in three months. A good team will say what they would change. A team that promises a ranking has nothing to say.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does SEO cost per month in India?',
        answer:
          'It depends on the size of the site, the competition, the content needed and whether local SEO is included. Ask for a written scope that names the work, then compare two quotes on that scope rather than on the headline figure.',
      },
      {
        question: 'Is SEO a one-time cost?',
        answer:
          'No, in practice. A one-time payment usually buys an audit and a list of fixes. Ranking and staying ranked needs ongoing pages, content and technical checks.',
      },
      {
        question: 'How long does SEO take to show results?',
        answer:
          'Technical and on-page fixes can show movement in a few weeks. Steady ranking for competitive keywords usually takes several months. Local ranking for one area is faster than national ranking for a head term.',
      },
      {
        question: 'Can anyone guarantee a ranking?',
        answer:
          'No. Search results depend on the search engine, the competition and the site. A promise of a fixed position is a warning sign when you are comparing agencies.',
      },
      {
        question: 'Is SEO cheaper than Google Ads?',
        answer:
          'They are different costs. Ads are a per-click spend that stops when you stop paying. SEO is monthly work that can keep producing traffic afterwards. Many businesses use both.',
      },
    ],
    related: {
      links: [
        { label: 'SEO services in India', href: '/services/seo-services-india/', note: 'Technical, on-page and local SEO.' },
        { label: 'Digital marketing cost in India', href: '/blog/digital-marketing-cost-india-guide/', note: 'Channels, ad budget and reporting.' },
        { label: 'SEO or Google Ads', href: '/blog/seo-or-google-ads-small-business/', note: 'Which to start with.' },
      ],
      posts: ['digital-marketing-cost-india-guide', 'digital-marketing-cost-raiganj'],
    },
  },

  {
    slug: 'ai-automation-cost-india',
    category: 'AI and automation',
    title: 'AI Automation Cost in India: What Decides It',
    description:
      'What decides AI automation cost in India: the workflow, the data, the integrations, the human handover and the monitoring, without a fake fixed price.',
    h1: 'AI automation cost in India: what decides it.',
    eyebrow: 'AI guide',
    published: '2026-12-08',
    readingTime: '6 min read',
    intro:
      'The cost of AI automation in India is decided by the workflow you choose, the data it needs, the systems it connects to, the human handover and the monitoring after launch. A per-month AI package without that list is not a scope you can test.',
    answer:
      'How much does AI automation cost in India? The price is decided by the workflow, the data, the integrations, the human handover and the monitoring. A single repeated task, such as answering appointment enquiries on WhatsApp, is a much smaller project than an agent that reads documents, updates three systems and reports exceptions. The workflow has to be described end to end first: what starts it, what the system may decide, what it must never do, and when a person takes over. The data matters too, because the system needs real messages, documents or records to test against. Each integration adds setup and failure handling. Monitoring and fallback rules are part of the build, not an extra, because an automation that fails silently costs more than the task it replaced. Start with one narrow case, measure it, then add the next.',
    takeaways: [
      'One repeated task is the cheapest useful starting point.',
      'The human handover and fallback are part of the cost.',
      'Real data is needed to test the workflow properly.',
      'Monitoring is a build cost, not an optional extra.',
    ],
    sections: [
      {
        heading: 'The workflow you choose',
        paragraphs: [
          'The first decision is which task to automate. A task the team repeats every day and can describe clearly is a good candidate. A vague goal such as using AI everywhere has no test for success and no way to price it.',
          'A narrow workflow that handles one case end to end is smaller, cheaper and easier to judge than a broad assistant that needs a person behind it. We price the narrow version first and add the next case only when the first one is working.',
        ],
      },
      {
        heading: 'The data and the examples',
        paragraphs: [
          'The system needs real examples: the messages customers send, the documents the team reads, the rules the business already applies. Without those, the workflow cannot be tested against the awkward cases that decide whether it is safe.',
          'Cleaning and organising those examples is real work. A quote that assumes the data is ready is usually the quote that grows later.',
        ],
        bullets: [
          'Real messages, chats or call transcripts',
          'The documents or forms the team handles',
          'The rules and the exceptions',
          'The cases where a person must take over',
        ],
      },
      {
        heading: 'The integrations',
        paragraphs: [
          'An automation is only useful if it can act: book the slot, update the record, send the message, create the invoice. Each of those actions is an integration with its own setup, permissions and failure handling.',
          'Ask which systems the workflow will read from and write to, and what happens when one of them is unavailable. That answer is a large part of the cost.',
        ],
      },
      {
        heading: 'The human handover and the guardrails',
        paragraphs: [
          'Every workflow needs a defined stopping point. When the system is unsure, when the data is missing, or when the customer asks for a person, it has to hand over cleanly and leave a record.',
          'The guardrails are what keep the automation honest: the sources it may use, the actions it may take and the things it must never say. They are designed, not bolted on.',
        ],
      },
      {
        heading: 'Monitoring and the monthly cost',
        paragraphs: [
          'An automation needs watching, because the inputs change and the failures are quiet. Monitoring covers the logs, the handover rate and the cases that failed, so the workflow can be corrected instead of silently drifting.',
          'Ask what the monthly support covers, how failures are reported and who fixes them. A one-time build with no monitoring leaves you with a system nobody is checking.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does AI automation cost in India?',
        answer:
          'There is no single price. It depends on the workflow, the data, the integrations, the handover rules and the monitoring. We send a written scope for one narrow workflow first, then price the next case separately.',
      },
      {
        question: 'Can we start with one task?',
        answer:
          'Yes, and we recommend it. A single repeated task that can be tested end to end proves the data and the handover before you invest in a wider system.',
      },
      {
        question: 'Why is the human handover part of the cost?',
        answer:
          'Because an automation that cannot hand over cleanly is not safe to use. The handover, the logging and the guardrails have to be designed and tested like any other feature.',
      },
      {
        question: 'Do we need our own data to build it?',
        answer:
          'Yes, where the workflow touches customers or documents. Real examples are the only way to test the awkward cases, and without them the system is a demo rather than a working tool.',
      },
      {
        question: 'Is there a monthly cost after launch?',
        answer:
          'Usually, for monitoring and model usage. Ask what the monthly support covers, how failures are reported and who fixes them before you commit.',
      },
    ],
    related: {
      links: [
        { label: 'AI development in India', href: '/services/ai-development-india/', note: 'Agents, document workflows and human handover.' },
        { label: 'AI and automation services', href: '/services/ai-automation/', note: 'The local AI service page.' },
        { label: 'AI appointment booking', href: '/products/ai-appointment-booking-software/', note: 'The live AI reception product.' },
      ],
      posts: ['software-development-cost-india-guide', 'digital-marketing-cost-india-guide'],
    },
  },
  {
    slug: 'custom-vs-readymade-software-india',
    category: 'Software',
    title: 'Custom vs Ready-Made Software: Which Fits Your Business',
    description:
      'Custom vs ready-made software in India: when a product is enough, when a custom build pays off, and the questions that decide it before you spend.',
    h1: 'Custom vs ready-made software: which fits your business.',
    eyebrow: 'Software guide',
    published: '2026-12-08',
    readingTime: '7 min read',
    intro:
      'The choice between custom and ready-made software is decided by how close your process is to the standard one, how much the gap costs you each month, and whether you can change how the team works. It is not decided by the size of the company.',
    answer:
      'Should you buy ready-made software or build a custom system? Ready-made wins when your process is close to the standard one, the product covers most of it and the remaining gaps can be handled by changing a habit. Custom wins when the gap costs money every month, when several departments have to share one record, or when the work has exceptions a product cannot express. A custom build costs more up front and needs a written scope and support. A product costs less up front and carries a subscription, but you change your process to fit it. The useful test is to list the ten things the team does daily, then mark which ones a product gets wrong. If the wrong ones touch money, stock or compliance, custom is usually justified. If they are preferences, the product is usually enough.',
    takeaways: [
      'Ready-made fits a standard process; custom fits a specific one.',
      'Count the monthly cost of the gap, not only the licence.',
      'A shared record across departments usually needs custom.',
      'Custom needs a written scope and a support plan.',
    ],
    sections: [
      {
        heading: 'Start with the process, not the product',
        paragraphs: [
          'Write down the ten things your team does every day: the invoice, the stock entry, the follow-up, the report. Then mark how a ready-made product would handle each one.',
          'The useful question is not which product has the most features. It is which product gets the work closest without forcing a change that costs you time or accuracy.',
        ],
      },
      {
        heading: 'When a ready-made product is the right answer',
        paragraphs: [
          'A standard billing counter, a basic clinic appointment book or a small inventory list is often served well by a product. The process is common, the exceptions are few, and the monthly fee is easier than a build.',
          'The product is also the right answer when the team is small and nobody can own a custom system. A system with no owner becomes a liability, however well it was built.',
        ],
        bullets: [
          'The process is close to the standard one',
          'The exceptions are rare or unimportant',
          'A subscription is easier than a build',
          'Someone in the team can own the tool',
        ],
      },
      {
        heading: 'When custom is justified',
        paragraphs: [
          'Custom is justified when the gap touches money, stock, compliance or the customer record, and when the workaround costs time every single day. It is also justified when several departments need one shared record instead of three copies.',
          'A custom build lets you keep the rules and reports that make the business work, and remove the double entry between teams. That is the part a product cannot give you without changing how you operate.',
        ],
      },
      {
        heading: 'The cost comparison people forget',
        paragraphs: [
          'The comparison is not licence versus build. It is total cost over three years: the subscription, the workarounds, the extra register, the hours spent reconciling and the cost of the gap when it affects a customer.',
          'Put a rough monthly number on the workaround. If the gap costs more each month than the build would cost spread over its life, custom is the cheaper option even though the invoice looks larger.',
        ],
      },
      {
        heading: 'The middle route',
        paragraphs: [
          'There is a middle route: use a product for the standard part and build a small module for the specific part, connected by an API. This is often cheaper than a full custom system and better than forcing a product to do something it was not designed for.',
          'We check which route is smaller before quoting. Sometimes the honest answer is to keep the product and change one process, and we will say so.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is custom software always better?',
        answer:
          'No. A ready-made product is better when the process is standard, the exceptions are few and someone in the team can own the tool. Custom is worth it when the gap costs money every month.',
      },
      {
        question: 'How do we know if the gap is big enough?',
        answer:
          'Put a rough monthly cost on the workaround: the extra register, the reconciliation, the hours. If that number is larger than the build cost spread over its life, custom is justified.',
      },
      {
        question: 'Can we start with a product and build later?',
        answer:
          'Yes, and it is often sensible. Start with a product the team will use, then build the specific module that a product cannot cover, connected by an API.',
      },
      {
        question: 'What does a custom build need from us?',
        answer:
          'A written scope, someone who can answer questions about the workflow, real data to test with, and a person who will own the system after handover. Without those, a custom build struggles.',
      },
      {
        question: 'How long before we see a return?',
        answer:
          'It depends on the workaround it removes. A build that replaces a daily double entry usually shows the time saving quickly. We agree what to measure before the build starts.',
      },
    ],
    related: {
      links: [
        { label: 'Software development in Raiganj', href: '/services/software-development/', note: 'Custom software from Raiganj.' },
        { label: 'Software development cost in India', href: '/blog/software-development-cost-india-guide/', note: 'What decides a custom quote.' },
        { label: 'ERP software development in India', href: '/services/erp-software-india/', note: 'When several departments need one record.' },
      ],
      posts: ['software-development-cost-india-guide', 'software-development-company-raiganj-guide'],
    },
  },
  {
    slug: 'software-development-company-raiganj-guide',
    category: 'Software',
    title: 'How to Choose a Software Development Company in Raiganj | ITMAITY',
    description:
      'A practical checklist for choosing a software development company in Raiganj and West Bengal: scope, team, support, data, testing, handover and the questions to ask.',
    h1: 'How to choose a software development company in Raiganj.',
    eyebrow: 'Software guide',
    published: '2026-12-07',
    readingTime: '7 min read',
    intro:
      'The best software development company in Raiganj is not the one with the longest portfolio. It is the one that can explain the workflow, write a scope, test with your data and support the system after launch. These are the checks that matter before you sign.',
    answer:
      'How do you choose a software development company in Raiganj? Start with the workflow, not the portfolio. Ask the company to describe your current process, the exceptions and the report you need at closing time. Ask for a written scope that lists the modules, the data, the roles, the integrations and what is out of scope. Meet the person who will actually build and support the system. Ask how the team tests with real invoices, records or jobs, and what the handover includes. A company that cannot explain the handover or the support terms is not ready for a custom build. Compare two quotes on the same scope, not on a headline price. The best company for you is the one that can show a working workflow and stay reachable after launch. Ask for references from the same industry.',
    takeaways: [
      'Start with the workflow, not the portfolio.',
      'A written scope is the first thing to ask for.',
      'Meet the person who builds and supports the system.',
      'Compare handover and support, not only the quote.',
    ],
    sections: [
      {
        heading: 'Start with the workflow',
        paragraphs: [
          'A software company can show a long portfolio and still build the wrong system. The first conversation should be about your working day: the registers, the handoffs, the exceptions and the report the team needs at closing time.',
          'If the company starts with a product demo before understanding the workflow, the project is already at risk. A custom system has to fit the work, not the other way round.',
        ],
      },
      {
        heading: 'Ask for a written scope',
        paragraphs: [
          'The scope should list the modules, the data, the roles, the integrations and what is deliberately out of scope. It should also say how changes are priced and who signs them off.',
          'A scope that only says billing software is not a scope. It is a category. Ask what the first version will do, what it will not do, and how the team will test it.',
        ],
        bullets: [
          'Modules and screens in the first version',
          'Data to import and who cleans it',
          'Roles and who can change what',
          'Integrations and third-party services',
          'What is out of scope for this phase',
        ],
      },
      {
        heading: 'Meet the person who will build it',
        paragraphs: [
          'Ask who will write the code and who will answer the phone after launch. A sales call is not a build plan. The person who understands the system should be in the handover.',
          'If the work is subcontracted, ask who owns the code, the data and the deployment access. Those answers belong in writing.',
        ],
      },
      {
        heading: 'Test with real data',
        paragraphs: [
          'A demo with sample data hides the awkward cases. The team should test with real invoices, records or jobs before go-live, including a failed entry, a correction and a month-end report.',
          'Ask how bugs are tracked and how long a fix takes. A system that cannot be corrected quickly becomes a second register.',
        ],
      },
      {
        heading: 'Check handover and support',
        paragraphs: [
          'The handover should include training, documentation, access details and a named support route. The local team should be able to run a normal day without the developer.',
          'Support terms should be in writing: what is covered, what is charged and how urgent issues are handled. A promise on a call is not a support plan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What should a software development company in Raiganj include in a quote?',
        answer:
          'The quote should list the modules, the data work, the roles, the integrations, the testing, the training and the support terms. It should also state what is out of scope and how changes are priced.',
      },
      {
        question: 'How long does custom software take?',
        answer:
          'It depends on the modules, the data and the integrations. A first working module can be weeks, while a multi-department system takes longer. Ask for a staged plan, not a single date before the scope is clear.',
      },
      {
        question: 'Can a small business afford custom software?',
        answer:
          'A small business usually needs one workflow done properly, not a large platform. Scoping the smallest system that removes the double entry is cheaper than buying a suite that the team will not use.',
      },
      {
        question: 'Do we need an office in Raiganj?',
        answer:
          'No. We are based in Raiganj and work with businesses across West Bengal and other states. The build, testing and handover can run remotely, with on-site work agreed in the scope.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'Support is agreed in writing. It can cover fixes, small changes, monitoring or a maintenance window. The handover should leave the local team able to run the normal day without the developer.',
      },
    ],
    related: {
      links: [
        { label: 'Software development in Raiganj', href: '/services/software-development/', note: 'Custom software, ERP and CRM from Raiganj.' },
        { label: 'Billing software', href: '/products/billing-software/', note: 'The product route for shops and traders.' },
        { label: 'Billing software for a Raiganj shop', href: '/blog/billing-software-raiganj-shop/', note: 'What to check before you buy.' },
      ],
      posts: ['website-development-cost-raiganj', 'digital-marketing-cost-raiganj'],
    },
  },
  {
    slug: 'website-development-cost-raiganj',
    category: 'Websites',
    title: 'Website Development Cost in Raiganj: What Decides It | ITMAITY',
    description:
      'What decides website development cost in Raiganj and West Bengal: page count, content, design, ecommerce, hosting and maintenance, without a fake fixed price.',
    h1: 'Website development cost in Raiganj: what decides it.',
    eyebrow: 'Website guide',
    published: '2026-12-07',
    readingTime: '6 min read',
    intro:
      'A website quote in Raiganj changes with the page list, the content, the design, the ecommerce features, the hosting and the support. A fixed package that does not list those items is not a quote you can compare.',
    answer:
      'How much does website development cost in Raiganj? The price is set by the page list, the content, the design, the ecommerce features, the hosting and the support. A small business site with a few pages costs less than a catalogue with payments, filters and stock. The quote should list the pages, who writes the content, the images, the forms, the domain and hosting, the SSL, the testing and the handover. Ask what is charged separately: extra pages, copywriting, product uploads, maintenance and changes. A fixed package without that list is not comparable. The cheapest quote can become the most expensive if the content, the hosting or the support is excluded. Compare two quotes on the same page list and the same handover. Ask for the written page list before you compare two quotes.',
    takeaways: [
      'The page list and the content set the base of the cost.',
      'Ecommerce and catalogue features are a separate scope.',
      'Hosting, SSL and maintenance belong in the quote.',
      'Compare two quotes on the same page list.',
    ],
    sections: [
      {
        heading: 'The page list and the content',
        paragraphs: [
          'A website is priced by what has to be built. A five-page business site, a clinic site with services and doctors, a catalogue with fifty products and an ecommerce store are different projects even if they look similar in a screenshot.',
          'The content is part of the work. Someone has to write the page copy, collect the images, check the facts and decide the call to action. If the quote leaves the content out, the project waits on the owner or the cost appears later.',
        ],
        bullets: [
          'Number of pages and templates',
          'Who writes and edits the copy',
          'Photos, logo and brand files',
          'Forms, WhatsApp and call paths',
          'Language and location pages',
        ],
      },
      {
        heading: 'Design and build',
        paragraphs: [
          'A custom design takes more time than a template. The build also covers the responsive layout, the navigation, the page speed, the metadata and the testing on a phone. Those are not extras; they decide whether the site works.',
          'Ask what the design includes: how many revisions, who approves the pages and what happens if the direction changes after the build starts.',
        ],
      },
      {
        heading: 'Ecommerce and catalogue features',
        paragraphs: [
          'A catalogue with products, categories and an enquiry button is not the same as a store with payments, shipping, tax, stock and order emails. The second needs more setup, testing and support.',
          'Ask how products are added, who uploads them and what happens when a price or stock changes. A store that the owner cannot update becomes a monthly cost.',
        ],
      },
      {
        heading: 'Hosting, domain and SSL',
        paragraphs: [
          'Hosting, the domain and the SSL certificate are part of the running cost. A cheap host can make a good site slow. The quote should say where the site will run, who owns the account and what happens at renewal.',
          'Keep the domain and hosting in the owner name where possible. The website company should have access, not sole ownership.',
        ],
      },
      {
        heading: 'Maintenance and updates',
        paragraphs: [
          'A website needs updates, backups, security checks and small content changes. Maintenance can be a monthly plan or a call-out arrangement. It should be separate from the build so it can be compared.',
          'Ask what a content change costs, how backups are kept and who is called if the site goes down. A launch without a support route is only half the project. Website maintenance is usually a monthly or yearly cost, and the figure depends on the platform, the update routine and how often the content changes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a website cost in Raiganj?',
        answer:
          'It depends on the page list, the content, the design, the ecommerce features, the hosting and the support. We send a written quote after the scope is clear instead of a fixed package that hides those items.',
      },
      {
        question: 'What is included in a website quote?',
        answer:
          'A complete quote lists the pages, the content work, the design revisions, the forms, the hosting, the domain, the SSL, the testing and the handover. It also states what is charged separately.',
      },
      {
        question: 'Do I need to pay monthly?',
        answer:
          'Hosting and maintenance can be monthly or annual. The build is usually a one-time scope. Ask which parts are recurring and what happens if you stop paying.',
      },
      {
        question: 'Can I update the site myself?',
        answer:
          'Where the site uses a content system, yes. For a small static site, we agree which parts the owner will update and how, so a text change does not need a developer.',
      },
      {
        question: 'Do you build ecommerce sites?',
        answer:
          'Yes, where the catalogue, the payments, the shipping and the stock rules are clear. An ecommerce store is a larger scope than a catalogue with an enquiry button, and the quote reflects that.',
      },
    ],
    related: {
      links: [
        { label: 'Website development in Raiganj', href: '/services/web-development/', note: 'Business, clinic, catalogue and ecommerce sites.' },
        { label: 'Computer shop or online order', href: '/blog/computer-shop-or-online-order/', note: 'What to check before buying hardware online.' },
        { label: 'Software development in Raiganj', href: '/services/software-development/', note: 'Custom systems behind the website.' },
      ],
      posts: ['software-development-company-raiganj-guide', 'digital-marketing-cost-raiganj'],
    },
  },
  {
    slug: 'digital-marketing-cost-raiganj',
    category: 'Digital marketing',
    title: 'Digital Marketing Cost in Raiganj: What Decides It | ITMAITY',
    description:
      'What decides digital marketing cost in Raiganj: local SEO, Google Business Profile, content, social media and paid ads, with no fake fixed packages.',
    h1: 'Digital marketing cost in Raiganj: what decides it.',
    eyebrow: 'Digital marketing guide',
    published: '2026-12-07',
    readingTime: '6 min read',
    intro:
      'Digital marketing cost in Raiganj depends on the goal, the starting point, the channels, the content and the ad budget. A monthly package that does not name the work is not a plan you can measure.',
    answer:
      'How much does digital marketing cost in Raiganj? The price depends on the goal, the starting point, the channels, the content and the ad budget. A Google Business Profile cleanup and a few local pages is a smaller scope than ongoing SEO, social media and paid campaigns. The plan should name the work: the profile updates, the pages, the posts, the ads, the tracking and the reporting. Ask what is included each month and what is charged separately. The ad budget is separate from the management fee. A package that promises a ranking or a lead count without naming the work is not measurable. Start with the channel that matches the goal, measure it for a defined period, and add the next channel only when the first one is working. Ask for the plan in writing.',
    takeaways: [
      'The goal and the starting point set the scope.',
      'The Google Business Profile is the first local asset.',
      'Content and the website carry the ranking work.',
      'The ad budget is separate from the management fee.',
    ],
    sections: [
      {
        heading: 'The goal and the starting point',
        paragraphs: [
          'More calls, more enquiries, more direction requests and more online orders are different goals. The starting point matters too: a business with no profile, no site and no tracking needs a different first month from one that already has traffic.',
          'A plan that starts with a channel list instead of a goal is hard to measure. Agree one goal, one measurement and one review date before the work starts.',
        ],
      },
      {
        heading: 'Local SEO and the Google Business Profile',
        paragraphs: [
          'For a Raiganj business, the profile is often the first thing a customer sees. Categories, services, hours, photos, the address, the phone and the website have to be complete and consistent.',
          'Reviews and citations support the profile, but they have to be real. A review request goes to every customer, not only the happy ones, and no one should be paid or filtered for a review.',
        ],
        bullets: [
          'Primary and secondary categories',
          'Services, products and attributes',
          'Hours, address and phone consistency',
          'Photos and posts',
          'Review requests and replies',
          'Local citations',
        ],
      },
      {
        heading: 'Content and the website',
        paragraphs: [
          'The website pages that answer real questions do more than a monthly blog post that no one reads. Service pages, cost guides and local pages should match how people search and end with a clear next step.',
          'Content work includes the writing, the editing, the internal links and the page structure. If the quote only says posts, ask how many, on what topics and who writes them.',
        ],
      },
      {
        heading: 'Social media',
        paragraphs: [
          'Social media is not one service. A local business may need a Google profile post, a WhatsApp status, a Facebook page and a few short videos. A different business may need none of those.',
          'Ask which platform, how often, who makes the creative and how the enquiries are tracked. Posting without a path to a call or a message is decoration, not marketing.',
        ],
      },
      {
        heading: 'Paid ads and the budget',
        paragraphs: [
          'Google Ads and Meta Ads have two costs: the ad spend and the management. The spend goes to the platform, the management covers the setup, the targeting, the creative and the review.',
          'A campaign should start only when the offer, the landing page and the tracking are ready. Otherwise the budget buys clicks that cannot be followed to an enquiry.',
        ],
      },
      {
        heading: 'What SEO and Google Ads cost per month',
        paragraphs: [
          'SEO is usually a monthly scope rather than a one-time payment, because the work continues: technical checks, new pages, content and reporting. The monthly figure depends on the size of the site, the competition for the keywords, how much content is needed and whether local SEO is included.',
          'Google Ads has a cost per click and a monthly budget, and both are set by the auction, the keyword and the competition. A small local campaign and a national one are not comparable. Ask for the management fee and the expected spend separately, because a single figure hides which part is the agency and which part is Google.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does digital marketing cost in Raiganj?',
        answer:
          'It depends on the goal, the starting point, the channels, the content and the ad budget. We send a written scope that names the monthly work and separates the ad spend from the management fee.',
      },
      {
        question: 'Is local SEO worth it for a small business?',
        answer:
          'For a business that serves a local area, the Google Business Profile and the local pages are often the highest-value work. It is worth doing when the profile, the site and the enquiry path are fixed together.',
      },
      {
        question: 'Do I need Google Ads?',
        answer:
          'Not always. Ads can produce enquiries quickly, but they need a budget, a clear offer and a landing page that converts. If the organic profile and pages are weak, fix those first or run ads to a stronger page.',
      },
      {
        question: 'How long before results?',
        answer:
          'Profile and on-page changes can show movement in weeks. Steady local ranking and compounding content usually take months. Paid ads can produce data sooner, but the cost continues while the ads run.',
      },
      {
        question: 'Do you guarantee rankings?',
        answer:
          'No. No honest agency can guarantee a Google ranking. We explain the work, the measurement and the review points, and we report what changed and what did not.',
      },
    ],
    related: {
      links: [
        { label: 'Digital marketing in Raiganj', href: '/services/digital-marketing/', note: 'Local SEO, profile, content, social and ads.' },
        { label: 'Website development in Raiganj', href: '/services/web-development/', note: 'The site the campaigns point to.' },
        { label: 'Billing software for a Raiganj shop', href: '/blog/billing-software-raiganj-shop/', note: 'The software side of the same business.' },
      ],
      posts: ['software-development-company-raiganj-guide', 'website-development-cost-raiganj'],
    },
  },
  {
    slug: 'digital-marketing-cost-india-guide',
    category: 'Digital marketing',
    title: 'Digital Marketing Cost in India: What Decides It',
    description:
      'What decides digital marketing cost in India: channels, goal, content, ad budget and reporting, and how to compare two agency quotes honestly.',
    h1: 'Digital marketing cost in India: what decides it.',
    eyebrow: 'Digital marketing guide',
    published: '2026-12-07',
    readingTime: '6 min read',
    intro:
      'The cost of digital marketing in India depends on the channels, the goal, the starting point, the content, the ad budget and how much of the work you want managed. A monthly package that does not name the work is not a plan you can measure.',
    answer:
      'How much does digital marketing cost in India? The price depends on the channels, the goal, the starting point, the content, the ad budget and how much of the work you want managed. A Google Business Profile cleanup and a few local pages is a smaller scope than ongoing SEO, social media and paid campaigns running together. The plan should name the work: the profile updates, the pages, the posts, the ads, the tracking and the reporting. Ask what is included each month and what is charged separately. The ad budget is separate from the management fee, because the spend goes to Google or Meta while the fee covers the setup, targeting, creative and review. A package that promises a ranking or a lead count without naming the work is not measurable, and nobody can honestly guarantee either. Start with the channel that matches the goal, measure it for a defined period, and add the next channel only when the first one is working.',
    takeaways: [
      'The goal and the starting point set the scope.',
      'The ad budget is separate from the management fee.',
      'Content and creative are real work, not extras.',
      'Compare two quotes on the monthly work, not the price.',
    ],
    sections: [
      {
        heading: 'The goal and the starting point',
        paragraphs: [
          'More calls, more enquiries, more direction requests and more online orders are different goals. The starting point matters too: a business with no profile, no site and no tracking needs a different first month from one that already has traffic and only needs conversion work.',
          'A plan that starts with a channel list instead of a goal is hard to measure. Agree one goal, one measurement and one review date before the work starts.',
        ],
      },
      {
        heading: 'The channels and what each costs',
        paragraphs: [
          'Local SEO covers the Google Business Profile, categories, services, photos, posts, Q&A, reviews and citations. Technical and on-page SEO covers indexing, speed, titles, headings, internal links and service pages.',
          'Content covers the guides and cost pages that answer questions before a buyer calls. Paid ads cover Google search, performance max or shopping, and Meta campaigns. Social covers planning, design, publishing and replies. Each is a distinct scope with its own monthly hours.',
        ],
        bullets: [
          'Local SEO and Google Business Profile',
          'Technical and on-page SEO',
          'Content and guides',
          'Google Ads and Meta Ads',
          'Social media management',
          'Email or WhatsApp follow-up flows',
        ],
      },
      {
        heading: 'The content and the creative',
        paragraphs: [
          'Someone has to write the pages, design the posts, edit the videos and check the facts. A package that promises a fixed number of posts without saying who writes them, how long they are and how many revisions are included is not comparable.',
          'Ask how many pieces per month, who approves them and what happens if a post needs a rewrite.',
        ],
      },
      {
        heading: 'The ad budget',
        paragraphs: [
          'The ad budget is separate from the management fee. The spend goes to Google or Meta; the fee covers the setup, targeting, creative, tracking and review.',
          'A campaign should start only when the offer, the landing page and the tracking are ready, otherwise the budget buys clicks that cannot be followed to an enquiry.',
        ],
      },
      {
        heading: 'Reporting and review',
        paragraphs: [
          'Good reporting is work. It means connecting Search Console, Analytics, call tracking and the ad accounts, then explaining what changed and what did not.',
          'A monthly report should show the goal, the numbers, the work done and the next step. If a channel is not producing, say so and stop it instead of keeping it for appearance.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does digital marketing cost in India?',
        answer:
          'It depends on the channels, the goal, the starting point, the content and the ad budget. We send a written scope that lists the monthly work and separates the ad spend from the management fee.',
      },
      {
        question: 'Is the ad budget included in the fee?',
        answer:
          'No. The ad spend goes to Google or Meta. The management fee covers the setup, targeting, creative, tracking and review. Keeping them separate makes the numbers honest.',
      },
      {
        question: 'Which channel should a small business start with?',
        answer:
          'Usually the Google Business Profile and the website pages first, because they are the foundation every other channel points to. Ads can come after the offer and the landing page are ready.',
      },
      {
        question: 'How long before digital marketing shows results?',
        answer:
          'Paid ads can produce data within days. Local SEO and content usually take months. We agree review points so you see what changed instead of waiting for one moment.',
      },
      {
        question: 'Do you guarantee a ranking or a lead count?',
        answer:
          'No. We report what changed and what did not, and we stop a channel that is not producing instead of keeping it for appearance.',
      },
    ],
    related: {
      links: [
        { label: 'Digital marketing services', href: '/services/digital-marketing/', note: 'Local SEO, profile, content, social and ads.' },
        { label: 'SEO services in India', href: '/services/seo-services-india/', note: 'Technical, on-page and local SEO from Raiganj.' },
        { label: 'Digital marketing cost in Raiganj', href: '/blog/digital-marketing-cost-raiganj/', note: 'The same breakdown for a local business.' },
      ],
      posts: ['digital-marketing-cost-raiganj', 'seo-or-google-ads-small-business'],
    },
  },
  {
    slug: 'website-development-cost-india-guide',
    category: 'Websites',
    title: 'Website Development Cost in India: What Decides It',
    description:
      'What decides website development cost in India: page list, content, design, ecommerce, hosting, maintenance and the platform, with no fake fixed price.',
    h1: 'Website development cost in India: what decides it.',
    eyebrow: 'Website guide',
    published: '2026-12-07',
    readingTime: '7 min read',
    intro:
      'A website quote in India changes with the page list, the content, the design, the ecommerce features, the platform, the hosting and the support. A fixed package that does not list those items is not a quote you can compare.',
    answer:
      'How much does website development cost in India? The price is set by the page list, the content, the design, the ecommerce features, the platform, the hosting and the support. A small business site with a few pages costs far less than a catalogue with payments, filters and stock. The quote should list the pages, who writes the content, the images, the forms, the domain and hosting, the SSL, the testing and the handover. Ask what is charged separately: extra pages, copywriting, product uploads, maintenance and changes. The platform matters too: WordPress, Shopify and a custom build have different costs and different running fees. A fixed package without that list is not comparable, and the cheapest quote can become the most expensive if the content, the hosting or the support is excluded. Compare two quotes on the same page list and the same handover, and ask who owns the domain and the hosting account.',
    takeaways: [
      'The page list and the content set the base of the cost.',
      'The platform changes both the build and the running cost.',
      'Ecommerce features are a separate scope.',
      'Who owns the domain and hosting matters.',
    ],
    sections: [
      {
        heading: 'The page list and the content',
        paragraphs: [
          'A website is priced by what has to be built. A five-page business site, a clinic site with services and doctors, a catalogue with fifty products and an ecommerce store are different projects even if they look similar in a screenshot.',
          'The content is part of the work. Someone has to write the page copy, collect the images, check the facts and decide the call to action. If the quote leaves the content out, the project waits on the owner or the cost appears later.',
        ],
        bullets: [
          'Number of pages and templates',
          'Who writes and edits the copy',
          'Photos, logo and brand files',
          'Forms, WhatsApp and call paths',
          'Language and location pages',
        ],
      },
      {
        heading: 'The platform: WordPress, Shopify or custom',
        paragraphs: [
          'WordPress suits a site the owner updates often, and it keeps hosting and content in your control. Shopify suits a standard retail catalogue and keeps payments, security and updates in one place, with a monthly subscription.',
          'A custom build costs more up front and gives more control, with no platform subscription. The right choice depends on the catalogue, the rules and who will maintain the site.',
        ],
      },
      {
        heading: 'Ecommerce and catalogue features',
        paragraphs: [
          'A catalogue with products, categories and an enquiry button is not the same as a store with payments, shipping, tax, stock and order emails. The second needs more setup, testing and support.',
          'Ask how products are added, who uploads them and what happens when a price or stock changes. A store the owner cannot update becomes a monthly cost.',
        ],
      },
      {
        heading: 'Hosting, domain and SSL',
        paragraphs: [
          'Hosting, the domain and the SSL certificate are part of the running cost. A cheap host can make a good site slow. The quote should say where the site will run, who owns the account and what happens at renewal.',
          'Keep the domain and hosting in the owner name where possible. The website company should have access, not sole ownership.',
        ],
      },
      {
        heading: 'Maintenance and updates',
        paragraphs: [
          'A website needs updates, backups, security checks and small content changes. Maintenance can be a monthly plan or a call-out arrangement, and it should be separate from the build so it can be compared.',
          'Ask what a content change costs, how backups are kept and who is called if the site goes down. A launch without a support route is only half the project.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a website cost in India?',
        answer:
          'It depends on the page list, the content, the design, the ecommerce features, the platform, the hosting and the support. We send a written quote after the scope is clear instead of a fixed package that hides those items.',
      },
      {
        question: 'Is WordPress cheaper than a custom website?',
        answer:
          'Usually to build, and it has a monthly hosting and maintenance cost. A custom build costs more up front and gives more control. The cheaper option is the one that fits how the site will be maintained.',
      },
      {
        question: 'What is included in a website quote?',
        answer:
          'A complete quote lists the pages, the content work, the design revisions, the forms, the hosting, the domain, the SSL, the testing and the handover. It also states what is charged separately.',
      },
      {
        question: 'Do I need to pay monthly?',
        answer:
          'Hosting and maintenance can be monthly or annual. The build is usually a one-time scope. Ask which parts are recurring and what happens if you stop paying.',
      },
      {
        question: 'Who should own the domain and hosting?',
        answer:
          'You should, wherever possible. The website company should have access to do the work, not sole ownership of the account. That keeps the site under your control.',
      },
    ],
    related: {
      links: [
        { label: 'Website development', href: '/services/web-development/', note: 'Business, clinic, catalogue and ecommerce sites.' },
        { label: 'WordPress development in India', href: '/services/wordpress-development-india/', note: 'Themes, plugins and WooCommerce stores.' },
        { label: 'Website cost in Raiganj', href: '/blog/website-development-cost-raiganj/', note: 'The local version of this guide.' },
      ],
      posts: ['website-development-cost-raiganj', 'wordpress-development-india'],
    },
  },
  {
    slug: 'software-development-cost-india-guide',
    category: 'Software',
    title: 'Software Development Cost in India: What Decides It',
    description:
      'What decides custom software development cost in India: modules, data, integrations, users, testing and support, plus how to compare two software quotes.',
    h1: 'Software development cost in India: what decides it.',
    eyebrow: 'Software guide',
    published: '2026-12-07',
    readingTime: '7 min read',
    intro:
      'The cost of custom software in India is decided by the scope, the modules, the data to import, the integrations, the users, the testing and the support after launch. A single number without that list is not a quote you can compare.',
    answer:
      'How much does software development cost in India? The price is set by the scope, the modules, the data to import, the integrations, the users, the testing and the support after launch. A first module that removes the double entry in one department is a smaller project than a full ERP with sales, purchase, inventory, accounts, HR and reports. Existing data is real work: the source may be Excel, an old desktop tool or a register, and someone has to clean it before migration. Each integration, such as a payment gateway, WhatsApp or an accounting system, adds setup and testing. Roles, branch-level data and reports change the design. Testing, training and support are part of the build, not extras. Compare two quotes on the same written scope and the same line items, then ask what is out of scope. ITMAITY, based in Raiganj, West Bengal, sends a written scope and a staged plan for clients across India.',
    takeaways: [
      'The modules and the first version set the base of the cost.',
      'Data migration and integrations are real work, not extras.',
      'Roles, branches and reports change the design.',
      'Compare two quotes on the same written scope.',
    ],
    sections: [
      {
        heading: 'The modules and the first version',
        paragraphs: [
          'A custom system is priced by what it has to do. A first module that removes the double entry in one department is a smaller project than a full ERP with sales, purchase, inventory, accounts, HR and reports.',
          'We usually split the work into phases so the team can start using the most important part early and add the next module when the first one is stable. A staged plan is also a better test of the vendor than one large invoice.',
        ],
      },
      {
        heading: 'The data and the migration',
        paragraphs: [
          'Existing data is real work. The source may be Excel, an old desktop tool, a register or a previous system. Someone has to check the format, clean the duplicates and agree what will be imported and what will not.',
          'A project that ignores the data usually fails at go-live, not in development. Ask how the data will be migrated and who checks it.',
        ],
        bullets: [
          'Where the current data lives',
          'Who cleans duplicates and wrong entries',
          'What will not be migrated',
          'How the migration is tested',
        ],
      },
      {
        heading: 'The integrations',
        paragraphs: [
          'Each integration has its own setup, testing and failure handling. A payment gateway, WhatsApp or SMS, an accounting or stock system, a dialer or a compliance API such as GST or e-invoice are all separate pieces of work.',
          'A quote that does not name the integrations is incomplete. The surprise cost is almost always in this line.',
        ],
      },
      {
        heading: 'The users, roles and reports',
        paragraphs: [
          'A system with one admin is simpler than one with agents, managers, branch heads and an owner who each see different data. Role-based access, audit trails and branch-level reporting change the design.',
          'So do the reports. A daily closing report and a multi-branch profitability report are different pieces of work, and each has to be tested with real numbers.',
        ],
      },
      {
        heading: 'Testing, training and support',
        paragraphs: [
          'A system is not finished when the screens work. It has to be tested with real invoices, records or jobs, including the awkward cases. The team has to be trained and the access handed over.',
          'Support terms should be in writing: what is covered, what is charged and how urgent issues are handled. A cheap build with no testing or support usually costs more in the first year.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does custom software development cost in India?',
        answer:
          'There is no single price. It depends on the modules, the data work, the integrations, the users, the testing and the support. We send a written scope and a staged plan, then price the work against it.',
      },
      {
        question: 'Why do two software quotes differ so much?',
        answer:
          'Usually because the scopes are different. One quote may exclude the data migration, the reports, the integrations or the support. Compare the line items, not only the total.',
      },
      {
        question: 'Is a cheap software quote a bad sign?',
        answer:
          'Not always, but a low quote with no written scope, no testing and no support usually costs more in the first year. Ask what is included and what is charged separately.',
      },
      {
        question: 'Can the project be split into phases?',
        answer:
          'Yes, and we recommend it. Starting with the module that carries the daily work proves the data and the training before the next module, and you see value earlier.',
      },
      {
        question: 'Do you build software for clients outside West Bengal?',
        answer:
          'Yes. We are based in Raiganj and work with businesses across India through calls, WhatsApp and screen sharing. On-site work is agreed in the written scope.',
      },
    ],
    related: {
      links: [
        { label: 'Software development in Raiganj', href: '/services/software-development/', note: 'Custom software, ERP and CRM from Raiganj.' },
        { label: 'ERP software development in India', href: '/services/erp-software-india/', note: 'Sales, purchase, inventory, accounts and HR.' },
        { label: 'How to choose a software development company', href: '/blog/software-development-company-raiganj-guide/', note: 'The checks that matter before you sign.' },
      ],
      posts: ['software-development-company-raiganj-guide', 'digital-marketing-cost-raiganj'],
    },
  },
  {
    slug: 'mobile-app-cost-india',
    category: 'Mobile apps',
    title: 'Mobile App Development Cost in India: What Decides It',
    description:
      'What decides mobile app development cost in India: screens, roles, backend, integrations, payments, store release and support, without a fake fixed price.',
    h1: 'Mobile app development cost in India: what decides it.',
    eyebrow: 'Mobile app guide',
    published: '2026-12-07',
    readingTime: '6 min read',
    intro:
      'The cost of a mobile app in India is decided by the screens, the user roles, the backend, the integrations, the payment setup, the store release and the support. An app is a product, not a single screen.',
    answer:
      'How much does mobile app development cost in India? The price is set by the screens, the user roles, the backend, the integrations, the payment setup, the store release and the support plan. A simple booking app is a much smaller project than a multi-vendor marketplace with payments and commissions. The app needs a backend, an admin panel and notifications, and those are part of the work. Push, SMS or WhatsApp messages, a payment gateway and offline sync each add setup and testing. The store release means the listing, the privacy information, screenshots and the build, with the client owning the developer account. Maintenance matters because store rules and phone systems change. A quote that lists only the screens is not a quote for an app. ITMAITY, based in Raiganj, West Bengal, builds for clients across India and sends a written scope before development starts.',
    takeaways: [
      'The screens and the user roles set the base of the cost.',
      'The backend and admin panel are part of the app.',
      'Payments, notifications and offline sync add work.',
      'Store release and maintenance belong in the budget.',
    ],
    sections: [
      {
        heading: 'The screens and the user roles',
        paragraphs: [
          'An app with one user type and five screens is a different project from an app with customers, staff, vendors and an admin, each with their own screens and permissions.',
          'The role model decides the number of screens, the backend rules and the amount of testing. Ask how many roles the app actually needs before comparing prices.',
        ],
        bullets: [
          'Number of screens and user types',
          'Who sees what data',
          'Which flows are essential in version one',
          'Design work and revisions',
        ],
      },
      {
        heading: 'The backend and the admin panel',
        paragraphs: [
          'Almost every app stores accounts, orders or messages, so it needs a backend and an admin panel. The app reads from and writes to that backend, and your team uses the panel to see and change the data.',
          'A quote that prices only the app screens will need a backend later. That is where the second invoice comes from.',
        ],
      },
      {
        heading: 'Payments, notifications and offline use',
        paragraphs: [
          'A payment gateway needs setup, testing and handling of failures. Push, SMS or WhatsApp messages need templates, rules and a provider account.',
          'Offline use is a decision, not a default. Some flows can work offline and sync later; the conflict rules decide how much work that adds.',
        ],
      },
      {
        heading: 'Store release and the developer account',
        paragraphs: [
          'The Play Store and App Store need a listing, screenshots, a privacy policy and a build that passes review. The client should own the developer account so the app is never held hostage.',
          'Release support should name who prepares the listing, who handles a rejection and what happens at the next update.',
        ],
      },
      {
        heading: 'Maintenance after launch',
        paragraphs: [
          'Phone operating systems and store rules change, so an app needs a route for updates. Maintenance can be a monthly plan or a call-out arrangement, agreed separately from the build.',
          'Ask what an update costs, how a crash is handled and who is called when the app stops working. A launch without a support route is only half the project.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a mobile app cost in India?',
        answer:
          'The cost depends on the number of screens, the user roles, the backend, the integrations, the payment setup and the store release. A simple booking app and a multi-vendor marketplace are very different projects.',
      },
      {
        question: 'Why is the backend included in the price?',
        answer:
          'Because the app cannot store accounts, orders or messages without it. The app and the backend are built together, so a screen that cannot get its data is not a finished feature.',
      },
      {
        question: 'Should I build for Android, iOS or both?',
        answer:
          'Most Indian businesses start with Android because it covers the largest share of users. A cross-platform build with Flutter or React Native gives both stores from one codebase when iPhones matter.',
      },
      {
        question: 'Is a mobile website cheaper than an app?',
        answer:
          'Usually yes, and sometimes it is the better first step. If the task works in a browser, a mobile web app can be cheaper to build and easier to update. We will say so if that is the honest answer.',
      },
      {
        question: 'Who owns the app and the store account?',
        answer:
          'You do. The client owns the developer account and the code. That keeps the app under your control at every renewal and update.',
      },
    ],
    related: {
      links: [
        { label: 'Mobile app development in India', href: '/services/mobile-apps-india/', note: 'Android, iOS and cross-platform apps from Raiganj.' },
        { label: 'Software development cost in India', href: '/blog/software-development-cost-india-guide/', note: 'What decides a custom software quote.' },
        { label: 'Mobile app development from Raiganj', href: '/services/mobile-apps/', note: 'The local app service page.' },
      ],
      posts: ['software-development-cost-india-guide', 'digital-marketing-cost-raiganj'],
    },
  },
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
        heading: 'The per-camera figure and the storage calculator',
        paragraphs: [
          'Owners often ask for a per-camera price. It only means something once the camera type, the recorder channels, the cable run and the retention days are fixed. A dome camera and an IP camera do not cost the same, and on a difficult site the cable can cost more than the camera.',
          'Storage is the other variable. The recorder drive is sized from the number of cameras, the resolution and the days you want to keep. A calculator gives an estimate, not a guarantee, because the bitrate and the scene both change the result. We size the drive from the actual camera settings and the retention you ask for.',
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
    answer:
      'The number of CCTV cameras a shop or office needs is decided by the coverage points, not a package size. Mark the entry and exit, the counter or cash point, the stock or record room and any blind corridor, then add the outdoor area if it matters. A small shop often needs two to four cameras. A larger shop, an office with several rooms, or a site with outdoor coverage needs a survey and a channel plan, because the recorder has to have enough channels for now and later. The camera type also changes the count: a wide dome can cover a small room, while an IP camera gives detail over a longer distance. Do not choose the count from a price list. Walk the site, list what has to be seen, then size the recorder and the storage from that list and the number of days you want to keep.',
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
    answer:
      'A small office network in North Bengal is designed from the building, not from a brand list. Start with the data points: who sits where, which desk needs a wired connection, where the printer, the CCTV recorder and the access points will go. Then plan the cable routes, the switch location and the power, because a run that crosses a concrete wall or a roof is a different job from a run above a false ceiling. Wi-Fi coverage comes next: one access point in a corner will not cover an office with two rooms and a cabin, so test at the desks that matter rather than next to the router. Size the switch with spare ports and label every run. A documented, labelled network costs a little more at installation and saves far more on every support call afterwards.',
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
    answer:
      'Buying a business computer from a shop or online is decided by configuration, warranty and support, not the lowest price. Check the processor generation and the memory, because an older generation at the same price is slower for years. Check the storage type: an SSD changes the daily experience more than a small processor step. Check the warranty type and who will service the machine locally, because a business machine that has to travel for repair stops work. Ask whether the invoice includes the operating system and the setup, or whether those are extras. A shop can let you see the machine and handle a warranty claim in person; an online order may be cheaper but leaves you with the courier and a call centre. For a work machine, the invoice is not the whole cost.',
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
    answer:
      'A useful AMC names what is covered and what is not. It should list the systems and the assets: which cameras, recorder, switches, access points and servers, and how many. It should state the checks, the visit frequency, what is handled remotely and what is chargeable, such as a replacement camera or a new cable run. A vague full maintenance contract is not a scope, and it usually hides the exclusions that matter at the moment something fails. Ask for the asset list and a sample report before you sign, because the report is what you will actually receive each month. Ask what happens when a fault is urgent, who is called and how quickly. An AMC without a response route is a schedule, not support. Read the exclusions first, then the price.',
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
    answer:
      'A billing software for a Raiganj shop should match how the counter actually bills. Check the GST invoice format first: HSN and SAC codes, the CGST and SGST split, your letterhead and the numbering your accountant expects. Then check the counter flow: barcode scanning or item search, part payments, returns and a hold bill. Stock and dues matter next, because a system that cannot show what is left or who owes what becomes a second register. Ask whether receipts can go on WhatsApp, whether the data can be exported when you leave, and who supports the software locally when the counter stops on a Saturday. Run a demo with your own items and your own tax rates before you pay. A cheap package that forces the counter to change how it works is not cheap.',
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
