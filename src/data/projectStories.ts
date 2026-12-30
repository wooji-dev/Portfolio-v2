import { englishStories } from './englishStories';
import { translateDemos } from './englishMedia';
import type { Language } from '../hooks/useLanguage';
import { caseStudies as sourceProjects } from './caseStudies';
import { projects as originalProjects } from './projects';
import { coreStories } from './detailedCore';
import { additionalStories } from './detailedAdditional';
import type { CaseStudy } from './storyTypes';
export type { CaseStudy } from './storyTypes';

const content = { ...coreStories, ...additionalStories };
const originalIds = originalProjects.map((project) => project.id);
const order = [...originalIds, ...sourceProjects.filter((p) => !originalIds.includes(p.id)).map((p) => p.id)];
export const originalProjectIds = originalIds;
export const caseStudies: CaseStudy[] = order.map((id) => {
  const project = sourceProjects.find((p) => p.id === id);
  const revised = content[id];
  if (!project || !revised) throw new Error(`Missing project content: ${id}`);
  return { ...project, ...revised };
});

export function getStory(id: string, language: Language): CaseStudy {
  const original = caseStudies.find((story) => story.id === id);
  if (!original) throw new Error(`Unknown project: ${id}`);
  const translation = englishStories[id];
  if (language === 'ko' || !translation) return original;
  return { ...original, ...translation, demos: translateDemos(id, original.demos) };
}
