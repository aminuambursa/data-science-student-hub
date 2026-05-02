import { DifficultyLevel, DomainArea } from '../../types';

interface ProjectFiltersProps {
  domains: Array<'All' | DomainArea>;
  difficulties: Array<'All' | DifficultyLevel>;
  selectedDomain: 'All' | DomainArea;
  selectedDifficulty: 'All' | DifficultyLevel;
  searchText: string;
  onSearchTextChange: (value: string) => void;
  onDomainChange: (value: 'All' | DomainArea) => void;
  onDifficultyChange: (value: 'All' | DifficultyLevel) => void;
}

export function ProjectFilters({
  domains,
  difficulties,
  selectedDomain,
  selectedDifficulty,
  searchText,
  onSearchTextChange,
  onDomainChange,
  onDifficultyChange,
}: ProjectFiltersProps) {
  return (
    <div className="catalog-controls">
      <div className="filter-label-row">Filters & Search</div>
      <div className="filter-row">
        <label className="filter-label">
          <span className="filter-name">Search projects</span>
          <input
            type="search"
            placeholder="Enter title, skill, topic..."
            value={searchText}
            onChange={(event) => onSearchTextChange(event.target.value)}
            className="filter-input"
          />
        </label>
        <label className="filter-label">
          <span className="filter-name">Domain</span>
          <select value={selectedDomain} onChange={(event) => onDomainChange(event.target.value as 'All' | DomainArea)} className="filter-select">
            {domains.map((domainOption) => (
              <option key={domainOption} value={domainOption}>
                {domainOption}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-label">
          <span className="filter-name">Difficulty</span>
          <select value={selectedDifficulty} onChange={(event) => onDifficultyChange(event.target.value as 'All' | DifficultyLevel)} className="filter-select">
            {difficulties.map((difficultyOption) => (
              <option key={difficultyOption} value={difficultyOption}>
                {difficultyOption === 'All' ? 'All Levels' : difficultyOption}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
