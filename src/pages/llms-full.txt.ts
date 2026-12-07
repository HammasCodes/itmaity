import type { APIRoute } from 'astro';
import { fieldPages } from '../data/fieldPages.ts';
import { softwareServices } from '../data/services.ts';
import { products } from '../data/products.ts';
import { caseStudies } from '../data/caseStudies.ts';
import { blogPosts } from '../data/blog.ts';
import {
  blogPostMarkdown,
  caseStudyMarkdown,
  fieldPageMarkdown,
  productMarkdown,
  serviceMarkdown,
} from '../lib/markdown.ts';

export const prerender = true;

const header = `# ITMAITY full content

> ITMAITY is a Raiganj team for CCTV, LAN, Wi-Fi, computer hardware, on-site IT support, websites and business software. Field work covers Raiganj and North Bengal. Software and commercial work is on https://itmaity.com/.

Base URL: https://itmaity.info/
Contact: support@itmaity.com, +91-99072-27112
Address: Opposite of GST Office, Chandar, Raiganj, Uttar Dinajpur, West Bengal - 733134
`;

const body = [
  header,
  ...fieldPages.map(fieldPageMarkdown),
  ...softwareServices.map(serviceMarkdown),
  ...products.map(productMarkdown),
  ...caseStudies.map(caseStudyMarkdown),
  ...blogPosts.map(blogPostMarkdown),
].join('\n\n---\n\n');

export const GET: APIRoute = () =>
  new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
