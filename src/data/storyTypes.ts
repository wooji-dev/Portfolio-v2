import type { CaseStudy as SourceProject } from './caseStudies';

export interface ProjectCase {
  title: string;
  kind: '문제 해결' | '설계와 구현' | '성능 비교' | '협업과 피드백';
  problem: string;
  investigation: string[];
  decision: string[];
  implementation: string[];
  comparison: { label: string; before: string; after: string }[];
  comparisonNote?: string;
  validation: { basis: string; results: string[]; limit: string };
  evidence?: string[];
}
export interface ProjectContent {
  background: string;
  usage: string;
  operation: string;
  users: string;
  contributions: { title: string; description: string }[];
  choices: { technology: string; reason: string }[];
  cases: ProjectCase[];
  outcomes: string[];
  learning: string;
  verification: string;
}
export type ProjectRevision = ProjectContent & Partial<SourceProject>;
export type CaseStudy = SourceProject & ProjectContent;
