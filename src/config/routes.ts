import type { Locale } from '@/i18n/config';
import { localizePath } from '@/i18n/utils';

/**
 * Locale-aware route builders shared by profile, archive and detail pages.
 * Keeps internal href derivation in a single place during the template migration.
 */
export type ArchiveTab = 'writing' | 'projects' | 'talks';

export function writingDetailPath(slug: string, lang: Locale): string {
  return localizePath(`/writing/${slug}`, lang);
}

export function projectDetailPath(slug: string, lang: Locale): string {
  return localizePath(`/projects/${slug}`, lang);
}

export function talkDetailPath(slug: string, lang: Locale): string {
  return localizePath(`/talks/${slug}`, lang);
}

export function archivePath(lang: Locale, tab?: ArchiveTab): string {
  const base = localizePath('/archive', lang);
  return tab ? `${base}?tab=${tab}` : base;
}
