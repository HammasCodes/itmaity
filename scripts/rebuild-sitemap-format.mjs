import fs from 'node:fs';

// Rebuild public/sitemap.xml in the same format as the two sitemaps on this
// server that Google fetches successfully (shritijewellers.com and
// aartisteelfurniture.com): changefreq and priority on every URL, compact
// single-newline layout, full ISO lastmod.
const file = 'public/sitemap.xml';
const text = fs.readFileSync(file, 'utf8');

const entries = [...text.matchAll(/<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .map((m) => ({ url: m[1], lastmod: m[2] || null }));
console.log('parsed', entries.length, 'urls');

const rules = [
  { test: /^\/$/, changeFrequency: 'daily', priority: '1.0' },
  { test: /^\/(cctv-installation-raiganj|network-installation-raiganj|computer-hardware-raiganj|it-support-amc-raiganj|field-projects)\//, changeFrequency: 'weekly', priority: '0.9' },
  { test: /^\/services\/$/, changeFrequency: 'weekly', priority: '0.9' },
  { test: /^\/products\/$/, changeFrequency: 'weekly', priority: '0.9' },
  { test: /^\/blog\//, changeFrequency: 'weekly', priority: '0.8' },
  { test: /^\/services\//, changeFrequency: 'weekly', priority: '0.8' },
  { test: /^\/products\//, changeFrequency: 'weekly', priority: '0.8' },
  { test: /^\/sectors\//, changeFrequency: 'monthly', priority: '0.7' },
  { test: /^\/locations\//, changeFrequency: 'monthly', priority: '0.7' },
  { test: /^\/case-studies\//, changeFrequency: 'monthly', priority: '0.7' },
  { test: /^\/about\//, changeFrequency: 'monthly', priority: '0.7' },
  { test: /^\/contact\//, changeFrequency: 'monthly', priority: '0.7' },
  { test: /^\/privacy\//, changeFrequency: 'yearly', priority: '0.5' },
];

const pick = (path) => {
  for (const r of rules) if (r.test.test(path)) return r;
  return { changeFrequency: 'weekly', priority: '0.8' };
};

const iso = (date) => `${date}T00:00:00.000Z`;

const urls = entries.map((e) => {
  const path = e.url.replace('https://itmaity.info', '');
  const rule = pick(path);
  const lines = [
    '<url>',
    `<loc>${e.url}</loc>`,
  ];
  if (e.lastmod) lines.push(`<lastmod>${iso(e.lastmod)}</lastmod>`);
  lines.push(`<changefreq>${rule.changeFrequency}</changefreq>`);
  lines.push(`<priority>${rule.priority}</priority>`);
  lines.push('</url>');
  return lines.join('\n');
});

const out = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(file, out);
console.log('written', urls.length, 'urls,', out.length, 'bytes');
