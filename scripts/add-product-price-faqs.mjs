import fs from 'node:fs';

const file = 'src/data/products.ts';
let text = fs.readFileSync(file, 'utf8');

const additions = {
  'billing-software': {
    question: 'How much does billing software cost?',
    answer:
      'The price depends on the number of counters, the users, the item count, the hardware, the data to import and the support plan. A single-counter shop and a multi-counter store with barcode billing are different scopes. We send a written quote after the demo, and we do not publish a fixed price because it would hide those items.',
  },
  'pathology-lab-software': {
    question: 'How much does pathology lab software cost?',
    answer:
      'The price depends on the number of users, the test catalogue, the report formats, the sample and worklist workflow, the data to import and the support plan. A single-collection lab and a multi-centre lab with home collection are different scopes. We quote after the demo, against a written scope.',
  },
  'clinic-management-software': {
    question: 'How much does clinic management software cost?',
    answer:
      'The price depends on the number of doctors and counters, the modules, the appointment rules, the data to import and the support plan. A single-doctor clinic and a multi-specialty practice are different scopes. The written quote follows the demo, so it reflects the workflow you actually run.',
  },
  'hospital-management-software': {
    question: 'How much does hospital management software cost?',
    answer:
      'The price depends on the number of beds, the wards, the users, the modules, the pharmacy setup and the data to import. A small nursing home and a multi-specialty hospital are different scopes. We send a written quote after the demo, and the deployment choice is part of that scope.',
  },
  'ai-appointment-booking-software': {
    question: 'How much does AI appointment booking cost?',
    answer:
      'The price depends on the channels, the call volume, the appointment rules, the integrations with your practice software and the handover setup. A single clinic and a multi-branch practice are different scopes. We quote after the demo, against the flow you actually run, and any telephony or messaging costs stay separate.',
  },
};

const slugs = Object.keys(additions);
let applied = 0;

for (const slug of slugs) {
  const start = text.indexOf(`slug: '${slug}'`);
  if (start === -1) { console.log('MISS', slug); continue; }
  const next = text.indexOf("\n  {\n    slug: '", start + 20);
  const end = next === -1 ? text.indexOf('\n];', start) : next;
  const block = text.slice(start, end);

  if (block.includes(additions[slug].question)) continue;

  const marker = block.lastIndexOf('    ],');
  if (marker === -1) { console.log('NO FAQS ARRAY', slug); continue; }

  const q = additions[slug].question.replace(/'/g, "\\'");
  const a = additions[slug].answer.replace(/'/g, "\\'");
  const insert = `      {\n        question: '${q}',\n        answer:\n          '${a}',\n      },\n`;

  const newBlock = block.slice(0, marker) + insert + block.slice(marker);
  text = text.slice(0, start) + newBlock + text.slice(end);
  applied += 1;
}

fs.writeFileSync(file, text);
console.log('applied', applied, 'of', slugs.length);
