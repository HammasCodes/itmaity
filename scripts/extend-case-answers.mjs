import fs from 'node:fs';

const file = 'src/data/caseStudies.ts';
let text = fs.readFileSync(file, 'utf8');

const tails = {
  'aarti-steel':
    ' A catalogue also needs a way to add a product without calling a developer, so the handover covers the add and edit flow.',
  'abol-tabol':
    ' If you already have a store that has stalled, we would rather review what exists than rebuild it from zero, and we will say which route is cheaper.',
  'bahala-lottery':
    ' For any regulated app the store policy check comes before design, because a rejected build costs more than a careful launch.',
  'bcd-medicare':
    ' The same approach suits any diagnostic centre that needs a credible public site without publishing clinical claims.',
  'dailyfreshnow':
    ' The app is part of our mobile portfolio, and the same team builds the admin side that keeps the catalogue and orders current.',
  'deys-cleaners':
    ' The booking path is tested on a phone before launch, because a laundry customer is usually standing in a doorway, not sitting at a desk.',
  'dr-rajdeep-baby-care':
    ' The clinic can update the practice details itself, so a change of timing or a new service does not need a developer.',
  'gca-skill':
    ' The same structure works for any institute that needs a clear course list and a short path from interest to an enquiry.',
  'hracfi-billing':
    ' The same discipline applies to any billing build: agree the invoice format and the reports with the people who close the day.',
  'hracfi-task':
    ' The same pattern suits any internal workflow app, and the first step is always naming who owns a task and what closes it.',
  'itmaity-calling':
    ' The reporting is the part teams use most, because a calling list only helps if the follow-up is visible the next morning.',
  'itmaity-game-hub':
    ' The portal also shows how we keep a lightweight site fast as the game list grows, which matters more than the frame rate.',
  'itmaity-hr':
    ' The monthly cycle is the part we scope first, because attendance, leave and salary have to agree before any report is trusted.',
  'itmaity-lifeline':
    ' Access control comes first in a portal like this, so the handover documents who can see what and how that is reviewed.',
  'phonesathi':
    ' The app landing page sits alongside the service site, so a customer can choose to call now or install the app later.',
  'roshan-interior':
    ' The same approach suits any design practice where a small portfolio has to carry more weight than a long service list.',
  'shriti-jewellers':
    ' That structure also keeps the site fast, because a catalogue with heavy photographs needs resizing and lazy loading to stay usable.',
};

let applied = 0;
for (const [slug, tail] of Object.entries(tails)) {
  const marker = `slug: '${slug}',`;
  const start = text.indexOf(marker);
  if (start === -1) { console.log('MISS', slug); continue; }
  const ansAt = text.indexOf('    answer:\n      \'', start);
  if (ansAt === -1) { console.log('NO ANSWER', slug); continue; }
  const closeAt = text.indexOf("',\n", ansAt + 20);
  if (closeAt === -1) { console.log('NO CLOSE', slug); continue; }
  const current = text.slice(ansAt, closeAt);
  if (current.includes(tail.trim().slice(0, 20))) continue;
  const escaped = tail.replace(/'/g, "\\'");
  text = `${text.slice(0, closeAt)}${escaped}${text.slice(closeAt)}`;
  applied += 1;
}

fs.writeFileSync(file, text);
console.log('extended', applied, 'of', Object.keys(tails).length);
