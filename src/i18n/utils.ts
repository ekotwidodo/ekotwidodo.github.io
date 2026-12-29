import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from './config';
import { ui, type UIKey } from './ui';

/**
 * Resolve the active locale from a URL pathname.
 * Falls back to the default locale when the first segment is not a locale.
 */
export function getLangFromUrl(url: URL): Locale {
  const firstSegment = url.pathname.split('/').filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : DEFAULT_LOCALE;
}

/**
 * Translation factory bound to a locale.
 * Returns `t(key, vars?)` which falls back to the default locale, then the key.
 */
export function useTranslations(lang: Locale) {
  const table = ui[lang] ?? ui[DEFAULT_LOCALE];
  const fallback = ui[DEFAULT_LOCALE];

  return function t(key: UIKey | string, vars?: Record<string, string | number>): string {
    let value: string = (table as Record<string, string>)[key] ?? (fallback as Record<string, string>)[key] ?? key;

    if (vars) {
      for (const [name, replacement] of Object.entries(vars)) {
        value = value.replaceAll(`{${name}}`, String(replacement));
      }
    }

    return value;
  };
}

/**
 * Prefix an absolute, locale-less path with a locale segment.
 * `localizePath('/', 'id')` -> `/id`
 */
export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return `/${lang}`;
  return `/${lang}${clean}`;
}

/**
 * Build a locale-aware path for the current page by stripping any existing
 * locale segment and re-prefixing with the target locale. Preserves the rest
 * of the path (and any query/hash) so the language switcher stays on the page.
 */
export function switchLocale(pathname: string, target: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  if (isLocale(parts[0])) {
    parts[0] = target;
    return `/${parts.join('/')}`;
  }
  return localizePath(pathname, target);
}

/** `getStaticPaths` payload used by every `/[lang]/*` route. */
export function localeStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}
