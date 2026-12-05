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
