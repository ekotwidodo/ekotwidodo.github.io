import type { Locale } from '@/i18n/config';

/**
 * Utility functions for date manipulation and formatting
 */

const SHORT_MONTHS: Record<Locale, readonly string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
};

/**
 * Locale-aware short date used by editorial meta labels (e.g., "Dec 14, 2026" / "Des 14, 2026").
 */
export function formatShortDate(date: Date | string | number, lang: Locale = 'en'): string {
  const d = new Date(date);
  return `${SHORT_MONTHS[lang][d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

/**
 * Locale-aware month + year used by archive meta labels (e.g., "Dec 2026" / "Des 2026").
 */
export function formatShortMonthYear(date: Date | string | number, lang: Locale = 'en'): string {
  const d = new Date(date);
  return `${SHORT_MONTHS[lang][d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Display label for a talk: an explicit label (e.g. year-only "2025") takes
 * precedence over the localized month + year derived from the date value.
 */
export function formatTalkDate(
  date: Date | string | number,
  lang: Locale = 'en',
  label: string = ''
): string {
  const explicit = label.trim();
  return explicit || formatShortMonthYear(date, lang);
}

/**
 * Format date for HTML time tag attribute datetime="YYYY-MM-DD"
 */
export function formatIsoDate(date: Date | string | number): string {
  return new Date(date).toISOString().split('T')[0];
}
