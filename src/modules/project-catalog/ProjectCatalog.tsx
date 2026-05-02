import { useMemo } from 'react';
import { DifficultyLevel, DomainArea, ProjectSummary } from '../../types';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';
import { ProjectStats } from './ProjectStats';

interface ProjectCatalogProps {
  projects: ProjectSummary[];
  searchText: string;
  selectedDomain: 'All' | DomainArea;
  selectedDifficulty: 'All' | DifficultyLevel;
  domainOptions: Array<'All' | DomainArea>;
  difficultyOptions: Array<'All' | DifficultyLevel>;
  onSearchTextChange: (value: string) => void;
  onDomainChange: (value: 'All' | DomainArea) => void;
  onDifficultyChange: (value: 'All' | DifficultyLevel) => void;
}

const sortOrder: DomainArea[] = ['Data Science', 'Data Analytics', 'Data Engineering', 'Cybersecurity'];

export function ProjectCatalog({
  projects,
  searchText,
  selectedDomain,
  selectedDifficulty,
  domainOptions,
  difficultyOptions,
  onSearchTextChange,
  onDomainChange,
  onDifficultyChange,
}: ProjectCatalogProps) {
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesDomain = selectedDomain === 'All' || project.domain === selectedDomain;
      const matchesDifficulty = selectedDifficulty === 'All' || project.difficulty === selectedDifficulty;
      const normalizedQuery = searchText.trim().toLowerCase();
      const matchesSearch =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.domain.toLowerCase().includes(normalizedQuery) ||
        project.instructor.toLowerCase().includes(normalizedQuery);
      return matchesDomain && matchesDifficulty && matchesSearch;
    });
  }, [projects, searchText, selectedDomain, selectedDifficulty]);

  const groupedByDomain = useMemo(() => {
    return filteredProjects.reduce<Record<DomainArea, ProjectSummary[]>>(
      (groups, project) => {
        groups[project.domain].push(project);
        return groups;
      },
      {
        'Data Science': [],
        'Data Analytics': [],
        'Data Engineering': [],
        Cybersecurity: [],
      }
    );
  }, [filteredProjects]);

  return (
    <section className="catalog-panel">
      <div className="catalog-heading">
        <h2>UK Data Science student project ideas</h2>
        <p>Search, filter, and explore a curated portfolio of 200 high-impact data projects across four domains.</p>
      </div>

      <ProjectStats />

      <ProjectFilters
        domains={domainOptions}
        difficulties={difficultyOptions}
        selectedDomain={selectedDomain}
        selectedDifficulty={selectedDifficulty}
        searchText={searchText}
        onSearchTextChange={onSearchTextChange}
        onDomainChange={onDomainChange}
        onDifficultyChange={onDifficultyChange}
      />

      {filteredProjects.length === 0 ? (
        <div className="empty-state">No projects match the current search or filters. Try broadening the criteria.</div>
      ) : (
        sortOrder.map((domain) => {
          const domainProjects = groupedByDomain[domain];
          if (domainProjects.length === 0) {
            return null;
          }

          return (
            <div key={domain} className="domain-section">
              <div className="domain-header">
                <h3>{domain}</h3>
                <span>{domainProjects.length} project ideas</span>
              </div>
              <div className="project-grid">
                {domainProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}
