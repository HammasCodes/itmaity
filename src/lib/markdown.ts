import type { FieldPage } from '../data/fieldPages.ts';
import type { SoftwareService } from '../data/services.ts';
import type { Product } from '../data/products.ts';
import type { CaseStudy } from '../data/caseStudies.ts';
import type { BlogPost } from '../data/blog.ts';

const SITE = 'https://itmaity.info';

function join(lines: string[]): string {
  return `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

export function fieldPageMarkdown(page: FieldPage): string {
  const lines = [`# ${page.h1}`, '', page.intro, '', '## In short', '', page.answer, ''];

  for (const section of page.sections) {
    lines.push(`## ${section.heading}`, '', ...section.body, '');
    if (section.bullets?.length) lines.push(...section.bullets.map((bullet) => `- ${bullet}`), '');
  }

  lines.push('## Questions', '');
  for (const faq of page.faqs) lines.push(`### ${faq.question}`, '', faq.answer, '');

  lines.push(`Source: ${SITE}/${page.slug}/`);
  return join(lines);
}

export function serviceMarkdown(service: SoftwareService): string {
  const lines = [`# ${service.h1}`, '', service.intro, ''];
  if (service.answer) lines.push('## In short', '', service.answer, '');

  lines.push('## What is included', '', ...service.includes.map((item) => `- ${item}`), '');
  lines.push('## How the work runs', '');
  for (const step of service.process) lines.push(`### ${step.title}`, '', step.body, '');

  lines.push('## Questions', '');
  for (const faq of service.faqs) lines.push(`### ${faq.question}`, '', faq.answer, '');

  lines.push(`Source: ${SITE}/services/${service.slug}/`);
  return join(lines);
}

export function productMarkdown(product: Product): string {
  const lines = [`# ${product.h1}`, '', product.intro, ''];
  if (product.answer) lines.push('## In short', '', product.answer, '');

  lines.push('## Features', '', ...product.features.map((feature) => `- ${feature}`), '');
  lines.push('## Who it is for', '', ...product.forWho.map((item) => `- ${item}`), '');

  if (product.proof.length > 0) {
    lines.push('## What we can show', '');
    for (const proof of product.proof) lines.push(`### ${proof.title}`, '', proof.body, '');
  }

  lines.push('## Questions', '');
  for (const faq of product.faqs) lines.push(`### ${faq.question}`, '', faq.answer, '');

  lines.push(`Source: ${SITE}/products/${product.slug}/`, `Product detail: ${product.comUrl}`);
  return join(lines);
}

export function caseStudyMarkdown(study: CaseStudy): string {
  const lines = [`# ${study.name}`, '', `**${study.type}** - ${study.status}`, '', study.summary, ''];
  if (study.answer) lines.push('## In short', '', study.answer, '');

  lines.push('## The project', '', ...study.intro, '');
  lines.push('## What we built', '', ...study.built.map((item) => `- ${item}`), '');
  lines.push('## Notes', '', ...study.notes, '');
  lines.push(`Live URL: ${study.url}`, `Source: ${SITE}/case-studies/${study.slug}/`);

  return join(lines);
}

export function blogPostMarkdown(post: BlogPost): string {
  const lines = [`# ${post.h1}`, '', `Published: ${post.published}`, '', post.intro, ''];
  if (post.answer) lines.push('## In short', '', post.answer, '');

  lines.push('## Key points', '', ...post.takeaways.map((item) => `- ${item}`), '');

  for (const section of post.sections) {
    lines.push(`## ${section.heading}`, '', ...section.paragraphs, '');
    if (section.bullets?.length) lines.push(...section.bullets.map((bullet) => `- ${bullet}`), '');
  }

  if (post.faqs.length > 0) {
    lines.push('## Questions', '');
    for (const faq of post.faqs) lines.push(`### ${faq.question}`, '', faq.answer, '');
  }

  lines.push('## Related', '');
  for (const link of post.related.links) lines.push(`- [${link.label}](${SITE}${link.href}): ${link.note}`);

  lines.push(`Source: ${SITE}/blog/${post.slug}/`);
  return join(lines);
}
