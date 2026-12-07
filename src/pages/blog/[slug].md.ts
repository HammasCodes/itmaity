import type { APIRoute } from 'astro';
import { blogPosts, type BlogPost } from '../../data/blog.ts';
import { blogPostMarkdown } from '../../lib/markdown.ts';

export const prerender = true;

export function getStaticPaths() {
  return blogPosts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const post = props.post as BlogPost;
  return new Response(blogPostMarkdown(post), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
