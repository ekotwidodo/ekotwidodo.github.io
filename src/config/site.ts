import yaml from 'yaml';
import { z } from 'zod';
import rawConfig from '../../site.config.yaml?raw';
import type { SiteConfig } from '@/types/site';

/**
 * Generic Zod schemas for validating the centralized `site.config.yaml`.
 * Completely generic and eliminates all hardcoded personal data from TypeScript codebase,
 * establishing `site.config.yaml` as the sole source of truth.
 */
const SiteConfigSchema = z.object({
  site: z.object({
    name: z.string(),
    short_name: z.string().optional().default(''),
    logo: z.string().optional().default('/logo.png'),
    favicon: z.string().optional().default('/favicon.png'),
    title: z.string(),
    tagline: z.string().optional().default('Sharing Insights & Exploring Technology'),
    version: z.string().optional().default('2.0.0'),
    subtitle: z.string().optional().default(''),
    description: z.string().optional().default(''),
    url: z.string().optional().default('')
  }),
  author: z.object({
    name: z.string(),
    title: z.string(),
    affiliation: z.string().optional().default(''),
    location: z.string().optional().default(''),
    avatar: z.string().optional().default(''),
    bio: z.string().optional().default(''),
    email: z.string().optional().default('')
  }),
  socials: z.record(z.string(), z.string()).optional().default({}),
  pagination: z
    .object({
      archivePageSize: z.number().int().positive().default(10),
      homeWritingLimit: z.number().int().positive().default(4),
      homeProjectsLimit: z.number().int().positive().default(3),
      homeTalksLimit: z.number().int().positive().default(3)
    })
    .optional()
    .default(() => ({
      archivePageSize: 10,
      homeWritingLimit: 4,
      homeProjectsLimit: 3,
      homeTalksLimit: 3
    })),
  analytics: z
    .object({
      gtm_container_id: z.string().optional().default('')
    })
    .optional()
    .default(() => ({
      gtm_container_id: ''
    }))
});

/**
 * Loads, parses, and validates site configuration strictly from `site.config.yaml`.
 * Completely generic and free of hardcoded personal text.
 */
function loadSiteConfig(): SiteConfig {
  const rawParsed = yaml.parse(rawConfig) || {};
  const validated = SiteConfigSchema.parse(rawParsed);

  return {
    name: validated.site.name,
    short_name: validated.site.short_name,
    logo: validated.site.logo,
    favicon: validated.site.favicon,
    title: validated.site.title,
    tagline: validated.site.tagline,
    version: validated.site.version,
    subtitle: validated.site.subtitle,
    description: validated.site.description,
    url: validated.site.url,
    author: {
      name: validated.author.name,
      title: validated.author.title,
      affiliation: validated.author.affiliation,
      location: validated.author.location,
      avatar: validated.author.avatar,
      bio: validated.author.bio,
      email: validated.author.email,
      socials: {
        ...validated.socials,
        ...(validated.author.email ? { email: validated.author.email } : {})
      }
    },
    pagination: {
      archivePageSize: validated.pagination.archivePageSize,
      homeWritingLimit: validated.pagination.homeWritingLimit,
      homeProjectsLimit: validated.pagination.homeProjectsLimit,
      homeTalksLimit: validated.pagination.homeTalksLimit
    },
    analytics: {
      gtm_container_id: validated.analytics?.gtm_container_id || ''
    }
  };
}

export const siteConfig: SiteConfig = loadSiteConfig();
