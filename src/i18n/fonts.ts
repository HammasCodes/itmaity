import type { LocaleCode } from './locales.ts';

import bengali from '@fontsource-variable/noto-sans-bengali/index.css?url';
import devanagari from '@fontsource-variable/noto-sans-devanagari/index.css?url';
import tamil from '@fontsource-variable/noto-sans-tamil/index.css?url';
import telugu from '@fontsource-variable/noto-sans-telugu/index.css?url';
import gujarati from '@fontsource-variable/noto-sans-gujarati/index.css?url';
import kannada from '@fontsource-variable/noto-sans-kannada/index.css?url';

/**
 * One script stylesheet per locale. English has none and keeps Plus Jakarta.
 * The URL is emitted as a standalone CSS asset, so a page links only the
 * stylesheet for its own locale instead of all six.
 */
export const localeFontUrls: Partial<Record<LocaleCode, string>> = {
  bn: bengali,
  hi: devanagari,
  mr: devanagari,
  ta: tamil,
  te: telugu,
  gu: gujarati,
  kn: kannada,
};
