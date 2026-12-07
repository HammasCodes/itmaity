import type { APIRoute } from 'astro';
import { products, type Product } from '../../data/products.ts';
import { productMarkdown } from '../../lib/markdown.ts';

export const prerender = true;

export function getStaticPaths() {
  return products.map((product) => ({
    params: { slug: product.slug },
    props: { product },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const product = props.product as Product;
  return new Response(productMarkdown(product), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
