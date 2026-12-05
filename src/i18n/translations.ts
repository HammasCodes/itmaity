import {
  defaultLocale,
  isLocaleCode,
  type LocaleCode,
  type TranslationStatus,
} from './locales.ts';

export type TranslationRecord = {
  /** English path, for example /services/web-development/ */
  path: string;
  locale: LocaleCode;
  /** Localized path, for example /bn/services/web-development/ */
  href: string;
  status: TranslationStatus;
};

/**
 * Add a record only after the translation has been built and reviewed.
 * Draft records are allowed, but they are never built, linked, sitemapped
 * or given hreflang until the status is reviewed or published.
 */
export const translationRecords: TranslationRecord[] = [];

function normalizePath(pathname: string): string {
  let path = pathname.split('#')[0].split('?')[0];
  if (!path.startsWith('/')) path = `/${path}`;
  if (!path.endsWith('/') && !path.includes('.')) path = `${path}/`;
  return path;
}

function stripLocalePrefix(pathname: string): string {
  const path = normalizePath(pathname);
  const segment = path.split('/').filter(Boolean)[0];

  if (!segment || segment === defaultLocale || !isLocaleCode(segment)) return path;

  const rest = path.split('/').slice(2).filter(Boolean).join('/');
  return rest ? `/${rest}/` : '/';
}

/** Resolve any English or localized path to its English source path. */
export function englishPathFor(pathname: string): string {
  const path = normalizePath(pathname);
  const direct = translationRecords.find((record) => record.href === path || record.path === path);
  if (direct) return direct.path;
  return stripLocalePrefix(path);
}

/**
 * Returns the reviewed and published alternates for a page, including English.
 * Draft translations are excluded, so they can never receive hreflang.
 * Returns an empty array when no translation has passed review.
 */
export function getLanguageAlternates(pathname: string): { hreflang: string; href: string }[] {
  const englishPath = englishPathFor(pathname);
  const reviewed = translationRecords.filter(
    (record) =>
      record.path === englishPath &&
      (record.status === 'reviewed' || record.status === 'published'),
  );

  if (reviewed.length === 0) return [];

  const alternates = [
    { hreflang: 'en', href: englishPath },
    ...reviewed.map((record) => ({ hreflang: record.locale, href: record.href })),
  ];

  const seen = new Set<string>();
  return alternates.filter((alternate) => {
    if (seen.has(alternate.hreflang)) return false;
    seen.add(alternate.hreflang);
    return true;
  });
}

export function isReviewed(locale: LocaleCode, englishPath: string): boolean {
  return translationRecords.some(
    (record) =>
      record.locale === locale &&
      record.path === normalizePath(englishPath) &&
      (record.status === 'reviewed' || record.status === 'published'),
  );
}
