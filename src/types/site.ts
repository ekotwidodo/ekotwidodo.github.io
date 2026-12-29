/**
 * Site metadata and configuration types.
 * Mirrors `site.config.yaml`, which is the single source of truth.
 */
export interface AuthorSocials {
  github?: string;
  linkedin?: string;
  medium?: string;
  instagram?: string;
  x?: string;
  googleScholar?: string;
  researchGate?: string;
  email?: string;
}

export interface AuthorProfile {
  name: string;
  title: string;
  affiliation: string;
  location: string;
  avatar: string;
  bio: string;
  email?: string;
  socials: AuthorSocials;
}

export interface PaginationConfig {
  /** Number of rows shown per page in the archive index. */
  archivePageSize: number;
  /** Number of latest writing entries shown on the profile page. */
  homeWritingLimit: number;
  /** Number of entries shown in the profile Projects & Research grid. */
  homeProjectsLimit: number;
  /** Number of entries shown in the profile Talks list. */
  homeTalksLimit: number;
}

export interface AnalyticsConfig {
  gtm_container_id?: string;
}

export interface SiteConfig {
  name: string;
  short_name?: string;
  logo?: string;
  favicon?: string;
  title: string;
  tagline?: string;
  version?: string;
  subtitle?: string;
  description: string;
  url: string;
  author: AuthorProfile;
  pagination: PaginationConfig;
  analytics?: AnalyticsConfig;
}
