export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type DomainArea = 'Data Science' | 'Data Analytics' | 'Data Engineering' | 'Cybersecurity';

export interface ProjectSummary {
  id: string;
  title: string;
  description: string;
  domain: DomainArea;
  difficulty: DifficultyLevel;
  durationWeeks: number;
  instructor: string;
}
