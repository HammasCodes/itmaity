import type { APIRoute } from 'astro';
import { caseStudies, type CaseStudy } from '../../data/caseStudies.ts';
import { caseStudyMarkdown } from '../../lib/markdown.ts';

export const prerender = true;

export function getStaticPaths() {
  return caseStudies.map((study) => ({
    params: { slug: study.slug },
    props: { study },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const study = props.study as CaseStudy;
  return new Response(caseStudyMarkdown(study), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
