/**
 * i18n configuration — supported locales and helpers.
 * Routing is hand-rolled: every page is generated for each locale under
 * `/[lang]/...` and the root `/` redirects to the default locale.
 */
export const LOCALES = ['en', 'id'] as const;

export type Locale = (typeof LOCALES)[number];

/** Locale used for the root redirect and as the dictionary fallback. */
export const DEFAULT_LOCALE: Locale = 'en';

/** Compact labels shown in the header language switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  id: 'ID'
};

/** Full BCP-47 tags for `<html lang>` and `hreflang` annotations. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: 'en',
  id: 'id'
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
