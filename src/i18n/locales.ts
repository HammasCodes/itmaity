export const localeCodes = ['en', 'bn', 'hi', 'ta', 'te', 'mr', 'gu', 'kn'] as const;

export type LocaleCode = (typeof localeCodes)[number];
export type TranslationStatus = 'draft' | 'reviewed' | 'published';

export type Locale = {
  code: LocaleCode;
  name: string;
  nativeName: string;
  dir: 'ltr';
  flag: 'globe' | 'india';
  font: string | null;
  fontImport: string | null;
  ogLocale: string;
};

export const locales: Locale[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    dir: 'ltr',
    flag: 'globe',
    font: null,
    fontImport: null,
    ogLocale: 'en_IN',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Bengali Variable',
    fontImport: '@fontsource-variable/noto-sans-bengali',
    ogLocale: 'bn_IN',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Devanagari Variable',
    fontImport: '@fontsource-variable/noto-sans-devanagari',
    ogLocale: 'hi_IN',
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Tamil Variable',
    fontImport: '@fontsource-variable/noto-sans-tamil',
    ogLocale: 'ta_IN',
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Telugu Variable',
    fontImport: '@fontsource-variable/noto-sans-telugu',
    ogLocale: 'te_IN',
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Devanagari Variable',
    fontImport: '@fontsource-variable/noto-sans-devanagari',
    ogLocale: 'mr_IN',
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Gujarati Variable',
    fontImport: '@fontsource-variable/noto-sans-gujarati',
    ogLocale: 'gu_IN',
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    dir: 'ltr',
    flag: 'india',
    font: 'Noto Sans Kannada Variable',
    fontImport: '@fontsource-variable/noto-sans-kannada',
    ogLocale: 'kn_IN',
  },
];

export const defaultLocale: LocaleCode = 'en';

export const localeByCode = Object.fromEntries(
  locales.map((locale) => [locale.code, locale]),
) as Record<LocaleCode, Locale>;

export function isLocaleCode(value: string): value is LocaleCode {
  return (localeCodes as readonly string[]).includes(value);
}

export function getCurrentLocale(pathname: string): LocaleCode {
  const first = pathname
    .split('?')[0]
    .split('#')[0]
    .split('/')
    .filter(Boolean)[0];

  if (first && first !== 'en' && isLocaleCode(first)) return first;
  return defaultLocale;
}

export function localePath(locale: LocaleCode, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}
