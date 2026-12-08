import fs from 'node:fs';

const file = 'src/data/blog.ts';
let text = fs.readFileSync(file, 'utf8');

const anchor = `      {
        heading: 'Paid ads and the budget',
        paragraphs: [
          'Google Ads and Meta Ads have two costs: the ad spend and the management. The spend goes to the platform, the management covers the setup, the targeting, the creative and the review.',
          'A campaign should start only when the offer, the landing page and the tracking are ready. Otherwise the budget buys clicks that cannot be followed to an enquiry.',
        ],
      },`;

const extra = `${anchor}
      {
        heading: 'What SEO and Google Ads cost per month',
        paragraphs: [
          'SEO is usually a monthly scope rather than a one-time payment, because the work continues: technical checks, new pages, content and reporting. The monthly figure depends on the size of the site, the competition for the keywords, how much content is needed and whether local SEO is included.',
          'Google Ads has a cost per click and a monthly budget, and both are set by the auction, the keyword and the competition. A small local campaign and a national one are not comparable. Ask for the management fee and the expected spend separately, because a single figure hides which part is the agency and which part is Google.',
        ],
      },`;

if (text.includes(anchor) && !text.includes('What SEO and Google Ads cost per month')) {
  text = text.replace(anchor, extra);
  fs.writeFileSync(file, text);
  console.log('applied');
} else {
  console.log('anchor missing or already applied');
}
