import fs from 'node:fs';
const file = 'src/data/blog.ts';
let text = fs.readFileSync(file, 'utf8');

const posts = `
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
`;

const marker = 'export const blogPosts: BlogPost[] = [\n';
const at = text.indexOf(marker);
if (at === -1) throw new Error('marker not found');
text = `${text.slice(0, at + marker.length)}${posts}${text.slice(at + marker.length)}`;
fs.writeFileSync(file, text);
console.log('inserted 2 posts');
