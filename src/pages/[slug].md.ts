import type { APIRoute } from 'astro';
import { fieldPages, type FieldPage } from '../data/fieldPages.ts';
import { fieldPageMarkdown } from '../lib/markdown.ts';

export const prerender = true;

export function getStaticPaths() {
  return fieldPages.map((page) => ({
    params: { slug: page.slug },
    props: { page },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const page = props.page as FieldPage;
  return new Response(fieldPageMarkdown(page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
