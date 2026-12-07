import type { APIRoute } from 'astro';
import { softwareServices, type SoftwareService } from '../../data/services.ts';
import { serviceMarkdown } from '../../lib/markdown.ts';

export const prerender = true;

export function getStaticPaths() {
  return softwareServices.map((service) => ({
    params: { slug: service.slug },
    props: { service },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const service = props.service as SoftwareService;
  return new Response(serviceMarkdown(service), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
