/** Optimised screenshot URLs per project slug, produced in OurWork.astro. */
export type WorkShots = Record<string, { wall: string; preview: string }>;

export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');
