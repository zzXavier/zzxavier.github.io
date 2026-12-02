import { getEntry } from 'astro:content';
import type { Locale } from './site';

export const projectSlugs = [
  'product-background-editing',
  'few-step-diffusion-distillation',
  'kontext-watercolor-studio',
  'pokebattle',
] as const;

type ProjectSlug = (typeof projectSlugs)[number];

export function projectPath(slug: ProjectSlug) {
  return '/projects/' + slug + '/';
}

export function getProjects(locale: Locale) {
  return Promise.all(
    projectSlugs.map(async (slug) => {
      const entry = await getEntry('projects', locale + '/' + slug);
      if (!entry) {
        throw new Error('Missing project content for ' + locale + '/' + slug);
      }
      return { ...entry, slug, path: projectPath(slug) };
    }),
  );
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
