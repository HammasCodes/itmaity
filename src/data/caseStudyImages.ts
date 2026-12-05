import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.webp', { eager: true });

export const caseStudyImages: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [
    path.split('/').pop()!.replace('.webp', ''),
    module.default,
  ]),
);
