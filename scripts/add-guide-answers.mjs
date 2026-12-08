import fs from 'node:fs';

const file = 'src/data/blog.ts';
let text = fs.readFileSync(file, 'utf8');

const answers = {
  'how-many-cctv-cameras-shop-office':
    'The number of CCTV cameras a shop or office needs is decided by the coverage points, not a package size. Mark the entry and exit, the counter or cash point, the stock or record room and any blind corridor, then add the outdoor area if it matters. A small shop often needs two to four cameras. A larger shop, an office with several rooms, or a site with outdoor coverage needs a survey and a channel plan, because the recorder has to have enough channels for now and later. The camera type also changes the count: a wide dome can cover a small room, while an IP camera gives detail over a longer distance. Do not choose the count from a price list. Walk the site, list what has to be seen, then size the recorder and the storage from that list and the number of days you want to keep.',
  'lan-cabling-wifi-small-office-north-bengal':
    'A small office network in North Bengal is designed from the building, not from a brand list. Start with the data points: who sits where, which desk needs a wired connection, where the printer, the CCTV recorder and the access points will go. Then plan the cable routes, the switch location and the power, because a run that crosses a concrete wall or a roof is a different job from a run above a false ceiling. Wi-Fi coverage comes next: one access point in a corner will not cover an office with two rooms and a cabin, so test at the desks that matter rather than next to the router. Size the switch with spare ports and label every run. A documented, labelled network costs a little more at installation and saves far more on every support call afterwards.',
  'computer-shop-or-online-order':
    'Buying a business computer from a shop or online is decided by configuration, warranty and support, not the lowest price. Check the processor generation and the memory, because an older generation at the same price is slower for years. Check the storage type: an SSD changes the daily experience more than a small processor step. Check the warranty type and who will service the machine locally, because a business machine that has to travel for repair stops work. Ask whether the invoice includes the operating system and the setup, or whether those are extras. A shop can let you see the machine and handle a warranty claim in person; an online order may be cheaper but leaves you with the courier and a call centre. For a work machine, the invoice is not the whole cost.',
  'amc-cctv-office-networks':
    'A useful AMC names what is covered and what is not. It should list the systems and the assets: which cameras, recorder, switches, access points and servers, and how many. It should state the checks, the visit frequency, what is handled remotely and what is chargeable, such as a replacement camera or a new cable run. A vague full maintenance contract is not a scope, and it usually hides the exclusions that matter at the moment something fails. Ask for the asset list and a sample report before you sign, because the report is what you will actually receive each month. Ask what happens when a fault is urgent, who is called and how quickly. An AMC without a response route is a schedule, not support. Read the exclusions first, then the price.',
  'billing-software-raiganj-shop':
    'A billing software for a Raiganj shop should match how the counter actually bills. Check the GST invoice format first: HSN and SAC codes, the CGST and SGST split, your letterhead and the numbering your accountant expects. Then check the counter flow: barcode scanning or item search, part payments, returns and a hold bill. Stock and dues matter next, because a system that cannot show what is left or who owes what becomes a second register. Ask whether receipts can go on WhatsApp, whether the data can be exported when you leave, and who supports the software locally when the counter stops on a Saturday. Run a demo with your own items and your own tax rates before you pay. A cheap package that forces the counter to change how it works is not cheap.',
};

let applied = 0;
for (const [slug, answer] of Object.entries(answers)) {
  const start = text.indexOf(`slug: '${slug}'`);
  if (start === -1) {
    console.log('MISS', slug);
    continue;
  }
  const introAt = text.indexOf('intro:', start);
  if (introAt === -1) {
    console.log('NO INTRO', slug);
    continue;
  }
  const endQuote = text.indexOf("',\n", introAt);
  if (endQuote === -1) {
    console.log('NO END', slug);
    continue;
  }
  const insertAt = endQuote + 3;
  if (text.slice(introAt, insertAt).includes('answer:')) continue;
  const escaped = answer.replace(/'/g, "\\'");
  text = `${text.slice(0, insertAt)}    answer:\n      '${escaped}',\n${text.slice(insertAt)}`;
  applied += 1;
}

fs.writeFileSync(file, text);
console.log('applied', applied, 'of', Object.keys(answers).length);
