import { localizePath, useTranslations } from '@/i18n/utils';
import type { Locale } from '@/i18n/config';
import { siteConfig } from '@/config/site';

/**
 * Locale-aware navigation model for the "Quiet Editorial" shell.
 *
 * Section links point at anchors on the profile page (About / Writing /
 * Projects / Talks); the Archive is a dedicated route. Research is folded into
 * "Projects" and CV / Contact are intentionally dropped.
 */
export type SectionKey = 'about' | 'writing' | 'projects' | 'talks';

export interface LocalizedNavItem {
  key: SectionKey;
  label: string;
  href: string;
}

/** Anchor ids used on the profile page. */
export const SECTION_ANCHORS: Record<SectionKey, string> = {
  about: 'tentang',
  writing: 'tulisan',
  projects: 'proyek',
  talks: 'talks'
};

export function getMainNav(lang: Locale): LocalizedNavItem[] {
  const t = useTranslations(lang);
  const home = localizePath('/', lang);

  return (['about', 'writing', 'projects', 'talks'] as SectionKey[]).map((key) => ({
    key,
    label: t(`nav.${key}`),
    href: `${home}#${SECTION_ANCHORS[key]}`
  }));
}

/** External profile links surfaced in the hero and the footer. */
export interface ExternalProfileLink {
  name: string;
  href: string;
}

export function getExternalProfiles(): ExternalProfileLink[] {
  const { socials } = siteConfig.author;
  const links: ExternalProfileLink[] = [];

  if (socials.github) links.push({ name: 'GitHub', href: socials.github });
  if (socials.googleScholar) links.push({ name: 'Google Scholar', href: socials.googleScholar });
  if (socials.linkedin) links.push({ name: 'LinkedIn', href: socials.linkedin });
  if (socials.medium) links.push({ name: 'Medium', href: socials.medium });
  if (socials.x) links.push({ name: 'X', href: socials.x });

  return links;
}

/** `mailto:` href and display label derived from author config. */
export function getContactEmail(): { href: string; label: string } | undefined {
  const raw = siteConfig.author.socials.email || siteConfig.author.email || '';
  if (!raw) return undefined;

  const address = raw.replace(/^mailto:/i, '');
  return { href: `mailto:${address}`, label: address };
}
